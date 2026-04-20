import { BadRequestException } from '@nestjs/common'
import { WORK_JOURNAL_FIELD_LABELS, WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'

export type CreateEntryPayload = {
  workDate: string
  workTypeId: string
  volume: number
  performerFullName: string
}

export type PatchEntryPayload = Partial<CreateEntryPayload>

export type CreateWorkTypePayload = {
  name: string
  unit: string
}

export type PatchWorkTypePayload = Partial<CreateWorkTypePayload>

export type ListEntriesQuery = {
  dateFrom?: string
  dateTo?: string
  sortDirection: 'asc' | 'desc'
}

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const datePattern = /^\d{4}-\d{2}-\d{2}$/

const ensureRecord = (input: unknown): Record<string, unknown> => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.bodyMustBeObject)
  }

  return input as Record<string, unknown>
}

const parseDate = (value: unknown, fieldName: string): string => {
  if (typeof value !== 'string' || !datePattern.test(value)) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.dateMustBeIso}`)
  }

  const parsed = new Date(`${value}T00:00:00.000Z`)
  if (Number.isNaN(parsed.getTime())) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.invalidDate}`)
  }

  if (parsed.toISOString().slice(0, 10) !== value) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.invalidDate}`)
  }

  return value
}

const parseUuid = (value: unknown, fieldName: string): string => {
  if (typeof value !== 'string' || !uuidPattern.test(value)) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.idMustBeUuid}`)
  }

  return value
}

export const parseEntryId = (value: unknown): string => parseUuid(value, WORK_JOURNAL_FIELD_LABELS.id)
export const parseWorkTypeId = (value: unknown): string => parseUuid(value, WORK_JOURNAL_FIELD_LABELS.id)

const MAX_VOLUME_SCALE = 3

const exceedsVolumeScale = (value: number): boolean => {
  const textValue = value.toString()
  if (/e/i.test(textValue)) {
    return true
  }

  const [, fractionPart = ''] = textValue.split('.')
  return fractionPart.length > MAX_VOLUME_SCALE
}

const parseVolume = (value: unknown): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.volumeMustBeNumber)
  }

  if (value <= 0) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.volumeMustBeGreaterThanZero)
  }

  if (exceedsVolumeScale(value)) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.volumeMaxScale)
  }

  return value
}

const parsePerformerFullName = (value: unknown): string => {
  return parseTextField(value, WORK_JOURNAL_FIELD_LABELS.performerFullName, 160)
}

const parseTextField = (value: unknown, fieldName: string, maxLength: number): string => {
  if (typeof value !== 'string') {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.fieldMustBeString}`)
  }

  const normalized = value.trim()
  if (!normalized) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.fieldRequired}`)
  }

  if (normalized.length > maxLength) {
    throw new BadRequestException(`${fieldName}: ${WORK_JOURNAL_MESSAGES.fieldTooLong}`)
  }

  return normalized
}

export const parseCreateEntryPayload = (body: unknown): CreateEntryPayload => {
  const source = ensureRecord(body)

  return {
    workDate: parseDate(source.workDate, WORK_JOURNAL_FIELD_LABELS.workDate),
    workTypeId: parseUuid(source.workTypeId, WORK_JOURNAL_FIELD_LABELS.workTypeId),
    volume: parseVolume(source.volume),
    performerFullName: parsePerformerFullName(source.performerFullName),
  }
}

export const parsePatchEntryPayload = (body: unknown): PatchEntryPayload => {
  const source = ensureRecord(body)
  const payload: PatchEntryPayload = {}

  if ('workDate' in source) {
    payload.workDate = parseDate(source.workDate, WORK_JOURNAL_FIELD_LABELS.workDate)
  }

  if ('workTypeId' in source) {
    payload.workTypeId = parseUuid(source.workTypeId, WORK_JOURNAL_FIELD_LABELS.workTypeId)
  }

  if ('volume' in source) {
    payload.volume = parseVolume(source.volume)
  }

  if ('performerFullName' in source) {
    payload.performerFullName = parsePerformerFullName(source.performerFullName)
  }

  if (Object.keys(payload).length === 0) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.patchPayloadMustIncludeField)
  }

  return payload
}

export const parseCreateWorkTypePayload = (body: unknown): CreateWorkTypePayload => {
  const source = ensureRecord(body)

  return {
    name: parseTextField(source.name, WORK_JOURNAL_FIELD_LABELS.name, 120),
    unit: parseTextField(source.unit, WORK_JOURNAL_FIELD_LABELS.unit, 24),
  }
}

export const parsePatchWorkTypePayload = (body: unknown): PatchWorkTypePayload => {
  const source = ensureRecord(body)
  const payload: PatchWorkTypePayload = {}

  if ('name' in source) {
    payload.name = parseTextField(source.name, WORK_JOURNAL_FIELD_LABELS.name, 120)
  }

  if ('unit' in source) {
    payload.unit = parseTextField(source.unit, WORK_JOURNAL_FIELD_LABELS.unit, 24)
  }

  if (Object.keys(payload).length === 0) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.patchPayloadMustIncludeField)
  }

  return payload
}

const parseSort = (value: unknown): 'asc' | 'desc' => {
  if (value === undefined) {
    return 'desc'
  }

  if (value === 'workDate:asc') {
    return 'asc'
  }

  if (value === 'workDate:desc') {
    return 'desc'
  }

  throw new BadRequestException(WORK_JOURNAL_MESSAGES.sortMustBeWorkDate)
}

export const parseListEntriesQuery = (query: unknown): ListEntriesQuery => {
  const source = ensureRecord(query)
  const dateFrom =
    source.dateFrom === undefined ? undefined : parseDate(source.dateFrom, WORK_JOURNAL_FIELD_LABELS.dateFrom)
  const dateTo = source.dateTo === undefined ? undefined : parseDate(source.dateTo, WORK_JOURNAL_FIELD_LABELS.dateTo)

  if (dateFrom && dateTo && dateFrom > dateTo) {
    throw new BadRequestException(WORK_JOURNAL_MESSAGES.dateRangeInvalid)
  }

  const payload: ListEntriesQuery = {
    sortDirection: parseSort(source.sort),
  }

  if (dateFrom) {
    payload.dateFrom = dateFrom
  }

  if (dateTo) {
    payload.dateTo = dateTo
  }

  return payload
}
