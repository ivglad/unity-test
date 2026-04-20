import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { createWorkType, getWorkEntries, getWorkTypes, removeWorkType } from './api'

const originalFetch = globalThis.fetch

afterEach(() => {
  globalThis.fetch = originalFetch
})

void describe('getWorkEntries', () => {
  void it('builds query string and returns parsed payload', async () => {
    let receivedUrl = ''
    let receivedInit: RequestInit | undefined
    const payload = [
      {
        id: 'entry-1',
        workDate: '2026-04-19',
        volume: 12.5,
        performerFullName: 'Иванов Иван',
        createdAt: '2026-04-19T10:00:00.000Z',
        updatedAt: '2026-04-19T10:00:00.000Z',
        workType: {
          id: 'type-1',
          name: 'Монтаж',
          unit: 'м2',
        },
      },
    ]

    globalThis.fetch = ((input, init) => {
      receivedUrl =
        typeof input === 'string' ? input : input instanceof URL ? input.toString() : new URL(input.url).toString()
      receivedInit = init
      return Promise.resolve(Response.json(payload))
    }) as typeof fetch

    const result = await getWorkEntries({
      sort: 'workDate:asc',
      dateFrom: '2026-04-01',
      dateTo: '2026-04-30',
    })

    assert.equal(receivedUrl, '/api/work-entries?sort=workDate%3Aasc&dateFrom=2026-04-01&dateTo=2026-04-30')
    assert.deepEqual(receivedInit?.headers, {
      'Content-Type': 'application/json',
    })
    assert.deepEqual(result, payload)
  })
})

void describe('createWorkType', () => {
  void it('sends POST method with json body', async () => {
    let receivedInit: RequestInit | undefined

    globalThis.fetch = ((_input, init) => {
      receivedInit = init
      return Promise.resolve(
        Response.json({
          id: 'type-1',
          name: 'Монтаж',
          unit: 'м2',
        }),
      )
    }) as typeof fetch

    await createWorkType({
      name: 'Монтаж',
      unit: 'м2',
    })

    assert.equal(receivedInit?.method, 'POST')
    assert.equal(receivedInit?.body, JSON.stringify({ name: 'Монтаж', unit: 'м2' }))
  })
})

void describe('removeWorkType', () => {
  void it('returns undefined for 204 response', async () => {
    globalThis.fetch = (() => Promise.resolve(new Response(null, { status: 204 }))) as typeof fetch
    const result = await removeWorkType('type-1')
    assert.equal(result, undefined)
  })
})

void describe('request error mapping', () => {
  void it('uses message field from json payload', async () => {
    globalThis.fetch = (() =>
      Promise.resolve(
        new Response(JSON.stringify({ message: 'Неверные данные' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }),
      )) as typeof fetch

    await assert.rejects(async () => getWorkTypes(), {
      message: 'Неверные данные',
    })
  })

  void it('joins array of messages from json payload', async () => {
    globalThis.fetch = (() =>
      Promise.resolve(
        new Response(JSON.stringify({ message: ['Ошибка A', 'Ошибка B'] }), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        }),
      )) as typeof fetch

    await assert.rejects(async () => getWorkTypes(), {
      message: 'Ошибка A, Ошибка B',
    })
  })
})
