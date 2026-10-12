// Creates the MySQL tables from schema.sql. Safe to run repeatedly (CREATE TABLE IF NOT EXISTS).
import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import logger from '../utils/logger.js';

const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf-8');

const connection = await mysql.createConnection({
	host: process.env.DB_HOST || 'localhost',
	port: parseInt(process.env.DB_PORT || '3306', 10),
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	multipleStatements: true,
});

try {
	await connection.query(schema);
	logger.info(`MySQL schema applied to database "${process.env.DB_NAME}"`);
} finally {
	await connection.end();
}
