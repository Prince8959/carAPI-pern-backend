import dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, 'postgresql', '.env') });

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in postgresql/.env');
}

export default defineConfig({
  schema: './postgresql/schema.js',
  out: './postgresql/drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
