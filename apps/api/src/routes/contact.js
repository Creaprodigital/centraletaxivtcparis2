import express from 'express';
import nodemailer from 'nodemailer';
import logger from '../utils/logger.js';
import pb from '../utils/pocketbase.js';

const router = express.Router();

// Create nodemailer transporter with SMTP configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_SERVER,
  port: parseInt(process.env.SMTP_PORT, 10),
  secure: true, // SSL/TLS for port 465
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

// POST /contact/send-email - Send contact form email
router.post('/send-email', async (req, res) => {
  const { name, email, message, phone } = req.body;

  // Validate all required fields
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'All fields (name, email, message) are required',
    });
  }

  // Save contact data to PocketBase
  await pb.collection('contacts').create({
    name,
    email,
    message,
    phone: phone || null,
    created: new Date().toISOString(),
  });

  // Send confirmation email to user
  await transporter.sendMail({
    from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_EMAIL}>`,
    to: email,
    subject: 'Confirmation de votre demande - Centrale Taxi VTC Paris',
    html: `
      <p>Bonjour ${name},</p>
      <p>Merci de nous avoir contactés. Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais.</p>
      <p>Cordialement,<br/>Centrale Taxi VTC Paris</p>
    `,
  });

  // Send notification email to admin
  await transporter.sendMail({
    from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_EMAIL}>`,
    to: process.env.SMTP_EMAIL,
    subject: 'Nouvelle demande de contact',
    html: `
      <p><strong>Nom:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Téléphone:</strong> ${phone || 'Non fourni'}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });

  logger.info(`Contact form email sent from ${email}`);

  res.json({
    success: true,
    message: 'Email sent successfully',
  });
});

export default router;