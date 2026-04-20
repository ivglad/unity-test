CREATE TABLE "work_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"work_date" date NOT NULL,
	"work_type_id" uuid NOT NULL,
	"volume" numeric(12, 3) NOT NULL,
	"performer_full_name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "work_entries_volume_gt_zero_chk" CHECK ("work_entries"."volume" > 0)
);
--> statement-breakpoint
CREATE TABLE "work_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"unit" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "work_types_name_unique" UNIQUE("name")
);
--> statement-breakpoint
INSERT INTO "work_types" ("name", "unit") VALUES
	('Кладка перегородок', 'м²'),
	('Монтаж опалубки', 'м²'),
	('Армирование', 'т'),
	('Бетонирование', 'м³'),
	('Прокладка кабеля', 'п.м.'),
	('Установка оконных блоков', 'шт')
ON CONFLICT ("name") DO NOTHING;
--> statement-breakpoint
ALTER TABLE "work_entries" ADD CONSTRAINT "work_entries_work_type_id_work_types_id_fk" FOREIGN KEY ("work_type_id") REFERENCES "public"."work_types"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "work_entries_work_date_idx" ON "work_entries" USING btree ("work_date");--> statement-breakpoint
CREATE INDEX "work_entries_work_type_id_idx" ON "work_entries" USING btree ("work_type_id");--> statement-breakpoint
CREATE INDEX "work_types_name_idx" ON "work_types" USING btree ("name");
