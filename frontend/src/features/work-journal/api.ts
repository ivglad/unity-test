import type {
  CreateWorkEntryPayload,
  CreateWorkTypePayload,
  ListEntriesParams,
  PatchWorkEntryPayload,
  PatchWorkTypePayload,
  WorkEntry,
  WorkType,
} from './types'

const request = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    ...init,
  })

  if (response.status === 204) {
    return undefined as T
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`

    const text = await response.text()
    if (text) {
      try {
        const parsed = JSON.parse(text) as { message?: unknown }
        if (typeof parsed.message === 'string' && parsed.message.trim()) {
          message = parsed.message
        } else if (Array.isArray(parsed.message) && parsed.message.length > 0) {
          const joined = parsed.message.filter((item) => typeof item === 'string').join(', ')
          if (joined) {
            message = joined
          }
        } else {
          message = text
        }
      } catch {
        message = text
      }
    }

    throw new Error(message)
  }

  return (await response.json()) as T
}

export const getWorkTypes = async (): Promise<WorkType[]> => request<WorkType[]>('/api/work-types')

export const createWorkType = async (payload: CreateWorkTypePayload): Promise<WorkType> =>
  request<WorkType>('/api/work-types', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const patchWorkType = async (id: string, payload: PatchWorkTypePayload): Promise<WorkType> =>
  request<WorkType>(`/api/work-types/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })

export const removeWorkType = async (id: string): Promise<void> =>
  request<void>(`/api/work-types/${id}`, {
    method: 'DELETE',
  })

export const getWorkEntries = async (params: ListEntriesParams): Promise<WorkEntry[]> => {
  const search = new URLSearchParams()
  search.set('sort', params.sort)

  if (params.dateFrom) {
    search.set('dateFrom', params.dateFrom)
  }

  if (params.dateTo) {
    search.set('dateTo', params.dateTo)
  }

  return request<WorkEntry[]>(`/api/work-entries?${search.toString()}`)
}

export const createWorkEntry = async (payload: CreateWorkEntryPayload): Promise<WorkEntry> =>
  request<WorkEntry>('/api/work-entries', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const patchWorkEntry = async (id: string, payload: PatchWorkEntryPayload): Promise<WorkEntry> =>
  request<WorkEntry>(`/api/work-entries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })

export const removeWorkEntry = async (id: string): Promise<void> =>
  request<void>(`/api/work-entries/${id}`, {
    method: 'DELETE',
  })
