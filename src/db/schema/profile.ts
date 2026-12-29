import { integer, pgTable } from "drizzle-orm/pg-core";
import { userTable } from "@/db/schema/users";

export const profileTable = pgTable("profiles", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id").notNull().unique().references(()=>userTable.id, {onDelete: "cascade"})
})