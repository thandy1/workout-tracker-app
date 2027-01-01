import { drizzle } from 'drizzle-orm/node-postgres';

/* 
    Initialize and exports the Drizzle database client so the rest of the application can execute queries.
*/

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set');
}

export const db = drizzle(databaseUrl);
