import { z } from 'zod'
import type { CreateWorkEntryPayload, CreateWorkTypePayload } from './types'

export type EntryFormState = {
  workDate: string
  workTypeId: string
  volume: string
  performerFullName: string
}

export type EntryFormErrors = {
  workDate?: string
  workTypeId?: string
  volume?: string
  performerFullName?: string
  root?: string
}

export type FilterFormState = {
  dateFrom: string
  dateTo: string
}

export type FilterFormErrors = {
  dateFrom?: string
  dateTo?: string
  root?: string
}

export type AppliedFilterState = {
  dateFrom?: string
  dateTo?: string
}

export type WorkTypeFormState = {
  name: string
  unit: string
}

export type WorkTypeFormErrors = {
  name?: string
  unit?: string
  root?: string
}

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/
const ruDatePattern = /^(\d{2})\.(\d{2})\.(\d{2}|\d{4})\.?$/

const isIsoDate = (value: string): boolean => {
  if (!isoDatePattern.test(value)) {
    return false
  }

  const parsed = new Date(`${value}T00:00:00.000Z`)
  if (Number.isNaN(parsed.getTime())) {
    return false
  }

  return parsed.toISOString().slice(0, 10) === value
}

const normalizeRuDateYear = (yearPart: string): string => {
  if (yearPart.length === 2) {
    return `20${yearPart}`
  }

  return yearPart
}

export const ruDateToIsoDate = (value: string): string | null => {
  const normalized = value.trim()
  const match = ruDatePattern.exec(normalized)

  if (!match) {
    return null
  }

  const [, dayRaw, monthRaw, yearRaw] = match
  if (!dayRaw || !monthRaw || !yearRaw) {
    return null
  }

  const year = normalizeRuDateYear(yearRaw)
  const iso = `${year}-${monthRaw}-${dayRaw}`
  if (!isIsoDate(iso)) {
    return null
  }

  return iso
}

export const isoDateToRuDate = (value: string): string => {
  if (!isIsoDate(value)) {
    return value
  }

  const [year, month, day] = value.split('-')
  if (!year || !month || !day) {
    return value
  }

  return `${day}.${month}.${year}`
}

const MAX_VOLUME_SCALE = 3
const volumeTransform = (rawValue: string): number => Number(rawValue.replace(',', '.'))

const hasAcceptableVolumeScale = (value: number): boolean => {
  const textValue = value.toString()
  if (/e/i.test(textValue)) {
    return false
  }

  const [, fractionPart = ''] = textValue.split('.')
  return fractionPart.length <= MAX_VOLUME_SCALE
}

const entrySchema = z.object({
  workDate: z.string().trim().min(1, 'Укажите дату выполнения'),
  workTypeId: z.string().trim().min(1, 'Выберите вид работ'),
  volume: z
    .string()
    .trim()
    .min(1, 'Укажите объём')
    .transform((value) => volumeTransform(value))
    .refine((value) => Number.isFinite(value), 'Объём должен быть числом')
    .refine((value) => value > 0, 'Объём должен быть больше 0')
    .refine(hasAcceptableVolumeScale, 'Допустимо не более 3 знаков после запятой'),
  performerFullName: z.string().trim().min(1, 'Укажите исполнителя').max(160, 'ФИО не должно превышать 160 символов'),
})

const workTypeSchema = z.object({
  name: z.string().trim().min(1, 'Укажите название вида работ').max(120, 'Название не должно превышать 120 символов'),
  unit: z.string().trim().min(1, 'Укажите единицу измерения').max(24, 'Единица не должна превышать 24 символа'),
})

export const validateEntryForm = (
  form: EntryFormState,
): { success: true; payload: CreateWorkEntryPayload } | { success: false; errors: EntryFormErrors } => {
  const result = entrySchema.safeParse(form)

  if (!result.success) {
    const errors: EntryFormErrors = {}

    for (const issue of result.error.issues) {
      const path = issue.path[0]
      if (path === 'workDate' || path === 'workTypeId' || path === 'volume' || path === 'performerFullName') {
        errors[path] = issue.message
      }
    }

    return { success: false, errors }
  }

  const workDateIso = ruDateToIsoDate(result.data.workDate)
  if (!workDateIso) {
    return {
      success: false,
      errors: {
        workDate: 'Дата должна быть в формате ДД.ММ.ГГГГ',
      },
    }
  }

  return {
    success: true,
    payload: {
      workDate: workDateIso,
      workTypeId: result.data.workTypeId,
      volume: result.data.volume,
      performerFullName: result.data.performerFullName,
    },
  }
}

export const validateFilters = (
  form: FilterFormState,
): { success: true; normalized: AppliedFilterState } | { success: false; errors: FilterFormErrors } => {
  const errors: FilterFormErrors = {}
  const dateFromRaw = form.dateFrom.trim()
  const dateToRaw = form.dateTo.trim()

  const dateFromIso = dateFromRaw ? (ruDateToIsoDate(dateFromRaw) ?? undefined) : undefined
  const dateToIso = dateToRaw ? (ruDateToIsoDate(dateToRaw) ?? undefined) : undefined

  if (dateFromRaw && !dateFromIso) {
    errors.dateFrom = 'Формат даты: ДД.ММ.ГГГГ'
  }

  if (dateToRaw && !dateToIso) {
    errors.dateTo = 'Формат даты: ДД.ММ.ГГГГ'
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors }
  }

  if (dateFromIso && dateToIso && dateFromIso > dateToIso) {
    return {
      success: false,
      errors: {
        root: 'Дата "от" не может быть позже даты "до"',
      },
    }
  }

  return {
    success: true,
    normalized: {
      dateFrom: dateFromIso,
      dateTo: dateToIso,
    },
  }
}

export const validateWorkTypeForm = (
  form: WorkTypeFormState,
): { success: true; payload: CreateWorkTypePayload } | { success: false; errors: WorkTypeFormErrors } => {
  const result = workTypeSchema.safeParse(form)

  if (!result.success) {
    const errors: WorkTypeFormErrors = {}

    for (const issue of result.error.issues) {
      const path = issue.path[0]
      if (path === 'name' || path === 'unit') {
        errors[path] = issue.message
      }
    }

    return { success: false, errors }
  }

  return {
    success: true,
    payload: {
      name: result.data.name,
      unit: result.data.unit,
    },
  }
}
