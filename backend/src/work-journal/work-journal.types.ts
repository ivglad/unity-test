export type WorkTypeView = {
  id: string
  name: string
  unit: string
}

export type WorkEntryView = {
  id: string
  workDate: string
  volume: number
  performerFullName: string
  createdAt: string
  updatedAt: string
  workType: WorkTypeView
}
