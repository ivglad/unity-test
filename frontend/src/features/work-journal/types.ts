export type SortParam = 'workDate:asc' | 'workDate:desc'

export type WorkType = {
  id: string
  name: string
  unit: string
}

export type WorkEntry = {
  id: string
  workDate: string
  volume: number
  performerFullName: string
  createdAt: string
  updatedAt: string
  workType: WorkType
}

export type ListEntriesParams = {
  dateFrom?: string
  dateTo?: string
  sort: SortParam
}

export type CreateWorkEntryPayload = {
  workDate: string
  workTypeId: string
  volume: number
  performerFullName: string
}

export type PatchWorkEntryPayload = Partial<CreateWorkEntryPayload>

export type CreateWorkTypePayload = {
  name: string
  unit: string
}

export type PatchWorkTypePayload = Partial<CreateWorkTypePayload>
