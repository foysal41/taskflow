ALTER TABLE "todo_tags" DROP CONSTRAINT "todo_tags_pkey";--> statement-breakpoint
ALTER TABLE "todo_tags" ADD PRIMARY KEY ("todo_id","tag_id");