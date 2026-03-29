import { pgTable, serial, integer, text, timestamp, boolean } from 'drizzle-orm/pg-core';

export const task = pgTable('task', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	priority: integer('priority').notNull().default(1)
});

export const gg3Signups = pgTable('GG3_Table', {
	id:          serial('id').primaryKey(),
	email:       text('email').notNull().unique(),
	firstName:   text('first_name'),
	createdAt:   timestamp('created_at').defaultNow().notNull(),
	zohoSynced:  boolean('zoho_synced').default(false).notNull(),
	emailSent:   boolean('email_sent').default(false).notNull()
});

export * from './auth.schema';
