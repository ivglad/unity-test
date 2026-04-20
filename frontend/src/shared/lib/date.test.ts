import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { formatRuDateLocal, getTodayIsoDateLocal, parseRuDateLocal } from './date'

void describe('parseRuDateLocal', () => {
  void it('returns local date for valid value', () => {
    const date = parseRuDateLocal('19.04.2026')
    assert.ok(date)
    assert.equal(date.getFullYear(), 2026)
    assert.equal(date.getMonth(), 3)
    assert.equal(date.getDate(), 19)
  })

  void it('returns undefined for invalid value', () => {
    assert.equal(parseRuDateLocal('31.02.2026'), undefined)
    assert.equal(parseRuDateLocal('bad'), undefined)
  })
})

void describe('formatRuDateLocal', () => {
  void it('keeps the same day for parsed value', () => {
    const parsed = parseRuDateLocal('19.04.2026')
    assert.ok(parsed)
    assert.equal(formatRuDateLocal(parsed), '19.04.2026')
  })
})

void describe('getTodayIsoDateLocal', () => {
  void it('returns local today in iso format', () => {
    const today = new Date()
    const expected = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    assert.equal(getTodayIsoDateLocal(), expected)
  })
})
