import { sql } from 'drizzle-orm';
import { db } from './index.js';

/* 
    Connectivity check to verify which database you're connected to. 
*/

const result = await db.execute(sql`select current_database() as name`);
console.log('Connected to', result.rows[0]?.name);
await db.$client.end(); // close the pool so the script exits
