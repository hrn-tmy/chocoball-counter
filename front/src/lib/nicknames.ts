import { request } from './api'
import type { NicknameListResponse } from '@/types/nickname'

export async function fetchNicknames(): Promise<NicknameListResponse> {
  return request<NicknameListResponse>('/nicknames')
}
