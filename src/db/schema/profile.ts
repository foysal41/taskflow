import { integer, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { userTable } from "@/db/schema/users";

export const profileTable = pgTable("profiles", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id").notNull().unique().references(()=>userTable.id, {onDelete: "cascade"}),
    bio: text(),
    avatarUrl: varchar("avatar_url", {length: 255})
})

export type profile = typeof profileTable.$inferSelect
export type newProfile = typeof profileTable.$inferInsert