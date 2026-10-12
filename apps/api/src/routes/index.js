import { Router } from 'express';
import healthCheck from './health-check.js';
import contactRouter from './contact.js';
import googleReviews from './google-reviews.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/contact', contactRouter);
    router.get('/google-reviews', googleReviews);

    return router;
};