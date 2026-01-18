import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });


export const {PORT, NODE_ENV, DB_URI, JWT_SECRET, JWT_EXPIRES_IN, QSTASH_TOKEN,QSTASH_URL} = process.env;


export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX = 100; // requests per IP

