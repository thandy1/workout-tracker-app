import { sql } from 'drizzle-orm';
import { boolean, pgTable, text, uniqueIndex, uuid } from 'drizzle-orm/pg-core';

/** Movements in the library, both seeded and custom. */
export const exercises = pgTable(
  'exercises',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    is_custom: boolean('is_custom').notNull(),
  },
  // Case-insensitive config, so "Bench Press" and "bench press" can't both exist.
  // TODO: once user accounts are implemented, change the case-insensitive config to apply uniqueness per-user.
  (table) => [uniqueIndex('exercises_name_unique').on(sql`lower(${table.name})`)],
);
