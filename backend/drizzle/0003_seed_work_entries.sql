INSERT INTO "work_entries" ("work_date", "work_type_id", "volume", "performer_full_name")
SELECT DATE '2026-04-10', wt.id, 58.250, 'Иванов Иван Иванович'
FROM "work_types" wt
WHERE wt.name = 'Кладка перегородок'
  AND NOT EXISTS (
    SELECT 1
    FROM "work_entries" we
    WHERE we."work_date" = DATE '2026-04-10'
      AND we."work_type_id" = wt.id
      AND we."performer_full_name" = 'Иванов Иван Иванович'
  );
--> statement-breakpoint
INSERT INTO "work_entries" ("work_date", "work_type_id", "volume", "performer_full_name")
SELECT DATE '2026-04-11', wt.id, 73.000, 'Петров Петр Петрович'
FROM "work_types" wt
WHERE wt.name = 'Монтаж опалубки'
  AND NOT EXISTS (
    SELECT 1
    FROM "work_entries" we
    WHERE we."work_date" = DATE '2026-04-11'
      AND we."work_type_id" = wt.id
      AND we."performer_full_name" = 'Петров Петр Петрович'
  );
--> statement-breakpoint
INSERT INTO "work_entries" ("work_date", "work_type_id", "volume", "performer_full_name")
SELECT DATE '2026-04-12', wt.id, 32.750, 'Сидоров Сидор Сидорович'
FROM "work_types" wt
WHERE wt.name = 'Бетонирование'
  AND NOT EXISTS (
    SELECT 1
    FROM "work_entries" we
    WHERE we."work_date" = DATE '2026-04-12'
      AND we."work_type_id" = wt.id
      AND we."performer_full_name" = 'Сидоров Сидор Сидорович'
  );
