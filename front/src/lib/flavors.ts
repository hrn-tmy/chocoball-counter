import { request } from './api'
import type { FlavorListResponse } from '@/types/flavor'

export async function fetchFlavors(): Promise<FlavorListResponse> {
  return request<FlavorListResponse>('/flavors')
}
