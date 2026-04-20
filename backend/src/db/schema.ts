import { sql } from 'drizzle-orm'
import { check, date, index, numeric, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const systemRecords = pgTable('system_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const workTypes = pgTable(
  'work_types',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull().unique(),
    unit: text('unit').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    workTypeNameIndex: index('work_types_name_idx').on(table.name),
    workTypeNameMaxLengthCheck: check('work_types_name_max_length_chk', sql`char_length(${table.name}) <= 120`),
    workTypeUnitMaxLengthCheck: check('work_types_unit_max_length_chk', sql`char_length(${table.unit}) <= 24`),
  }),
)

export const workEntries = pgTable(
  'work_entries',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    workDate: date('work_date', { mode: 'string' }).notNull(),
    workTypeId: uuid('work_type_id')
      .references(() => workTypes.id, { onDelete: 'restrict' })
      .notNull(),
    volume: numeric('volume', { precision: 12, scale: 3 }).notNull(),
    performerFullName: text('performer_full_name').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    workDateIndex: index('work_entries_work_date_idx').on(table.workDate),
    workTypeIdIndex: index('work_entries_work_type_id_idx').on(table.workTypeId),
    volumeCheck: check('work_entries_volume_gt_zero_chk', sql`${table.volume} > 0`),
    performerFullNameMaxLengthCheck: check(
      'work_entries_performer_full_name_max_length_chk',
      sql`char_length(${table.performerFullName}) <= 160`,
    ),
  }),
)
