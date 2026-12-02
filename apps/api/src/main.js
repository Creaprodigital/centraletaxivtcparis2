import dotenv from 'dotenv';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import routes from './routes/index.js';
import { errorMiddleware } from './middleware/index.js';
import logger from './utils/logger.js';


const app = express();

process.on('uncaughtException', (error) => {
	logger.error('Uncaught exception:', error);
});
  
process.on('unhandledRejection', (reason, promise) => {
	logger.error('Unhandled rejection at:', promise, 'reason:', reason);
});

process.on('SIGINT', async () => {
	logger.info('Interrupted');
	process.exit(0);
});

process.on('SIGTERM', async () => {
	logger.info('SIGTERM signal received');

	await new Promise(resolve => setTimeout(resolve, 3000));

	logger.info('Exiting');
	process.exit();
});

// CSP is off: the site loads Google Fonts, Google reviews photos and the booking iframe.
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors({
	origin: process.env.CORS_ORIGIN,
	credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// The website calls the API under /hcgi/api (see apps/web/src/lib/apiServerClient.js).
app.use('/hcgi/api', routes());

app.use('/hcgi/api', (req, res) => {
	res.status(404).json({ error: 'Route not found' });
});

// Serve the built website (npm run build) and fall back to index.html for client-side routes.
const webDir = fileURLToPath(new URL('../../../dist', import.meta.url));

if (existsSync(webDir)) {
	app.use(express.static(webDir));
	app.get('/{*splat}', (req, res, next) => {
		// Missing files (e.g. /images/logo.png) get a real 404, only page routes get index.html.
		if (path.extname(req.path)) {
			return next();
		}
		res.sendFile('index.html', { root: webDir });
	});
} else {
	logger.warn(`Website build not found at ${webDir}, run "npm run build" first`);
}

app.use(errorMiddleware);

app.use((req, res) => {
	res.status(404).send('Not found');
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
	logger.info(`🚀 API Server running on http://localhost:${port}`);
});

export default app;