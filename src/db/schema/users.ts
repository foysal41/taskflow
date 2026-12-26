import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const userTable  = pgTable("users", {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    name: varchar({length:255}).notNull(),
    age:integer().notNull(),
    email:varchar({length: 255}).notNull().unique()
})


export type User = typeof userTable.$inferSelect;
export type NewUser = typeof userTable.$inferInsert;