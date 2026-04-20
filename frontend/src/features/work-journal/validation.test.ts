import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  isoDateToRuDate,
  ruDateToIsoDate,
  validateEntryForm,
  validateFilters,
  validateWorkTypeForm,
} from './validation'

void describe('ruDateToIsoDate', () => {
  void it('converts ru date with 2-digit year and trailing dot', () => {
    assert.equal(ruDateToIsoDate('01.12.26.'), '2026-12-01')
  })

  void it('returns null for invalid date', () => {
    assert.equal(ruDateToIsoDate('31.02.2026'), null)
  })
})

void describe('isoDateToRuDate', () => {
  void it('converts iso date to ru format', () => {
    assert.equal(isoDateToRuDate('2026-04-19'), '19.04.2026')
  })

  void it('returns source value for invalid iso date', () => {
    assert.equal(isoDateToRuDate('2026-13-19'), '2026-13-19')
  })
})

void describe('validateEntryForm', () => {
  void it('returns normalized payload for valid form', () => {
    const result = validateEntryForm({
      workDate: '19.04.2026',
      workTypeId: 'type-1',
      volume: '12,5',
      performerFullName: '  Иванов Иван  ',
    })

    assert.deepEqual(result, {
      success: true,
      payload: {
        workDate: '2026-04-19',
        workTypeId: 'type-1',
        volume: 12.5,
        performerFullName: 'Иванов Иван',
      },
    })
  })

  void it('returns workDate error for invalid date format', () => {
    const result = validateEntryForm({
      workDate: '2026-04-19',
      workTypeId: 'type-1',
      volume: '12,5',
      performerFullName: 'Иванов Иван',
    })

    assert.deepEqual(result, {
      success: false,
      errors: {
        workDate: 'Дата должна быть в формате ДД.ММ.ГГГГ',
      },
    })
  })

  void it('returns volume error for too many fractional digits', () => {
    const result = validateEntryForm({
      workDate: '19.04.2026',
      workTypeId: 'type-1',
      volume: '1.2345',
      performerFullName: 'Иванов Иван',
    })

    assert.deepEqual(result, {
      success: false,
      errors: {
        volume: 'Допустимо не более 3 знаков после запятой',
      },
    })
  })
})

void describe('validateFilters', () => {
  void it('returns normalized iso range for valid filters', () => {
    const result = validateFilters({
      dateFrom: '01.04.2026',
      dateTo: '30.04.2026',
    })

    assert.deepEqual(result, {
      success: true,
      normalized: {
        dateFrom: '2026-04-01',
        dateTo: '2026-04-30',
      },
    })
  })

  void it('returns root error when date range is inverted', () => {
    const result = validateFilters({
      dateFrom: '30.04.2026',
      dateTo: '01.04.2026',
    })

    assert.deepEqual(result, {
      success: false,
      errors: {
        root: 'Дата "от" не может быть позже даты "до"',
      },
    })
  })
})

void describe('validateWorkTypeForm', () => {
  void it('returns trimmed payload for valid form', () => {
    const result = validateWorkTypeForm({
      name: '  Монтаж ',
      unit: ' м2 ',
    })

    assert.deepEqual(result, {
      success: true,
      payload: {
        name: 'Монтаж',
        unit: 'м2',
      },
    })
  })

  void it('returns validation errors for empty fields', () => {
    const result = validateWorkTypeForm({
      name: '',
      unit: '',
    })

    assert.deepEqual(result, {
      success: false,
      errors: {
        name: 'Укажите название вида работ',
        unit: 'Укажите единицу измерения',
      },
    })
  })
})
