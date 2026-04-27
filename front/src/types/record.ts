import type { Angel } from './angel'
import type { Nickname } from './nickname'
import type { Flavor } from './flavor'

export interface Record {
  id: number
  nickname: Nickname
  flavor: Flavor
  angel: Angel
  eatenAt: string
}

export interface RecordListResponse {
  data: Record[]
  total: number
  page: number
  perPage: number
}

export interface RecordSummary {
  total: number
  goldCount: number
  silverCount: number
  silverTarget: number
}

export interface RecordFormValues {
  nicknameId: number
  flavorId: number
  angel: Angel
  eatenAt: string
}

export interface FilterState {
  dateFrom: string
  dateTo: string
  nicknameIds: number[]
  flavorIds: number[]
  angels: Angel[]
}

export const emptyFilter: FilterState = {
  dateFrom: '',
  dateTo: '',
  nicknameIds: [],
  flavorIds: [],
  angels: [],
}

export function countActiveFilters(f: FilterState): number {
  let n = 0
  if (f.dateFrom || f.dateTo) n++
  if (f.nicknameIds.length > 0) n++
  if (f.flavorIds.length > 0) n++
  if (f.angels.length > 0) n++
  return n
}
