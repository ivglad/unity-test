import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseCreateEntryPayload,
  parseCreateWorkTypePayload,
  parseEntryId,
  parseListEntriesQuery,
  parsePatchEntryPayload,
  parsePatchWorkTypePayload,
  parseWorkTypeId,
} from './work-journal.validation.js'

void describe('parseCreateEntryPayload', () => {
  void it('parses valid create payload', () => {
    const result = parseCreateEntryPayload({
      workDate: '2026-04-18',
      workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
      volume: 24.5,
      performerFullName: 'Иванов Иван Иванович',
    })

    assert.deepEqual(result, {
      workDate: '2026-04-18',
      workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
      volume: 24.5,
      performerFullName: 'Иванов Иван Иванович',
    })
  })

  void it('throws on non-positive volume', () => {
    assert.throws(() =>
      parseCreateEntryPayload({
        workDate: '2026-04-18',
        workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
        volume: 0,
        performerFullName: 'Иванов Иван Иванович',
      }),
    )
  })

  void it('accepts volume with valid decimal scale despite float imprecision', () => {
    const result = parseCreateEntryPayload({
      workDate: '2026-04-18',
      workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
      volume: 0.12,
      performerFullName: 'Иванов Иван Иванович',
    })

    assert.equal(result.volume, 0.12)
  })

  void it('throws on volume with more than 3 fractional digits', () => {
    assert.throws(() =>
      parseCreateEntryPayload({
        workDate: '2026-04-18',
        workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
        volume: 1.2345,
        performerFullName: 'Иванов Иван Иванович',
      }),
    )
  })

  void it('trims performer full name', () => {
    const result = parseCreateEntryPayload({
      workDate: '2026-04-18',
      workTypeId: '8e6c0da2-349f-4f00-95d3-71248f5485f7',
      volume: 1,
      performerFullName: '  Иванов Иван Иванович  ',
    })

    assert.equal(result.performerFullName, 'Иванов Иван Иванович')
  })
})

void describe('parsePatchEntryPayload', () => {
  void it('parses partial patch payload', () => {
    const result = parsePatchEntryPayload({
      volume: 11.25,
      performerFullName: 'Петров Петр Петрович',
    })

    assert.deepEqual(result, {
      volume: 11.25,
      performerFullName: 'Петров Петр Петрович',
    })
  })

  void it('throws on empty payload', () => {
    assert.throws(() => parsePatchEntryPayload({}))
  })

  void it('throws on invalid work date format', () => {
    assert.throws(() =>
      parsePatchEntryPayload({
        workDate: '18.04.2026',
      }),
    )
  })
})

void describe('parseListEntriesQuery', () => {
  void it('parses query with defaults', () => {
    const result = parseListEntriesQuery({})

    assert.deepEqual(result, {
      sortDirection: 'desc',
    })
  })

  void it('parses query with date range and asc sort', () => {
    const result = parseListEntriesQuery({
      dateFrom: '2026-04-01',
      dateTo: '2026-04-30',
      sort: 'workDate:asc',
    })

    assert.deepEqual(result, {
      dateFrom: '2026-04-01',
      dateTo: '2026-04-30',
      sortDirection: 'asc',
    })
  })

  void it('throws when date range is invalid', () => {
    assert.throws(() =>
      parseListEntriesQuery({
        dateFrom: '2026-05-01',
        dateTo: '2026-04-30',
      }),
    )
  })

  void it('throws when sort param is invalid', () => {
    assert.throws(() =>
      parseListEntriesQuery({
        sort: 'volume:asc',
      }),
    )
  })
})

void describe('parseCreateWorkTypePayload', () => {
  void it('parses valid create payload', () => {
    const result = parseCreateWorkTypePayload({
      name: 'Монтаж опалубки',
      unit: 'м2',
    })

    assert.deepEqual(result, {
      name: 'Монтаж опалубки',
      unit: 'м2',
    })
  })

  void it('throws on empty name', () => {
    assert.throws(() =>
      parseCreateWorkTypePayload({
        name: '',
        unit: 'м2',
      }),
    )
  })

  void it('trims fields', () => {
    const result = parseCreateWorkTypePayload({
      name: '  Монтаж опалубки  ',
      unit: '  м2  ',
    })

    assert.deepEqual(result, {
      name: 'Монтаж опалубки',
      unit: 'м2',
    })
  })
})

void describe('parsePatchWorkTypePayload', () => {
  void it('parses partial patch payload', () => {
    const result = parsePatchWorkTypePayload({
      unit: 'т',
    })

    assert.deepEqual(result, {
      unit: 'т',
    })
  })

  void it('throws on empty payload', () => {
    assert.throws(() => parsePatchWorkTypePayload({}))
  })
})

void describe('parseEntryId', () => {
  void it('parses valid uuid', () => {
    assert.equal(parseEntryId('8e6c0da2-349f-4f00-95d3-71248f5485f7'), '8e6c0da2-349f-4f00-95d3-71248f5485f7')
  })

  void it('throws on invalid uuid', () => {
    assert.throws(() => parseEntryId('bad-id'))
  })
})

void describe('parseWorkTypeId', () => {
  void it('parses valid uuid', () => {
    assert.equal(parseWorkTypeId('8e6c0da2-349f-4f00-95d3-71248f5485f7'), '8e6c0da2-349f-4f00-95d3-71248f5485f7')
  })

  void it('throws on invalid uuid', () => {
    assert.throws(() => parseWorkTypeId('bad-id'))
  })
})
