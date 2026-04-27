import { request, buildQuery } from './api'
import type { Record, RecordListResponse, RecordSummary, RecordFormValues, FilterState } from '@/types/record'
import { PER_PAGE } from './constants'

export async function fetchRecords(page: number, filter: FilterState): Promise<RecordListResponse> {
  const query = buildQuery({
    page,
    per_page: PER_PAGE,
    date_from: filter.dateFrom,
    date_to: filter.dateTo,
    nickname_ids: filter.nicknameIds,
    flavor_ids: filter.flavorIds,
    angels: filter.angels,
  })
  return request<RecordListResponse>(`/records${query}`)
}

export async function fetchSummary(): Promise<RecordSummary> {
  return request<RecordSummary>('/records/summary')
}

export async function createRecord(values: RecordFormValues): Promise<Record> {
  return request<Record>('/records', {
    method: 'POST',
    body: JSON.stringify(values),
  })
}

export async function updateRecord(id: number, values: RecordFormValues): Promise<Record> {
  return request<Record>(`/records/${id}`, {
    method: 'PUT',
    body: JSON.stringify(values),
  })
}

export async function deleteRecord(id: number): Promise<void> {
  return request<void>(`/records/${id}`, { method: 'DELETE' })
}
