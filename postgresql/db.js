import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '.env') });

if (!process.env.DATABASE_URL)
  throw new Error('DATABASE_URL is required');

const poolConfig = {
  connectionString: process.env.DATABASE_URL,
};

if (
  process.env.DATABASE_URL.includes('sslmode=require') ||
  process.env.DATABASE_URL.includes('sslmode=verify-full') ||
  process.env.DATABASE_URL.includes('sslmode=prefer')
) {
  poolConfig.ssl = { rejectUnauthorized: false };
}

const pool = new pg.Pool(poolConfig);
const db = drizzle(pool);
export default db;