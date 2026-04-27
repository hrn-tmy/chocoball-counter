const BASE_URL = import.meta.env['VITE_API_BASE_URL'] ?? 'http://localhost:8080'

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

  if (res.status === 204) return undefined as T

  const body: unknown = await res.json()

  if (!res.ok) {
    const message = (body as { message?: string }).message ?? `HTTP ${res.status}`
    throw new Error(message)
  }

  return body as T
}

export function buildQuery(params: Record<string, unknown>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    if (Array.isArray(value)) {
      for (const v of value) search.append(key, String(v))
    } else {
      search.set(key, String(value))
    }
  }
  const s = search.toString()
  return s ? `?${s}` : ''
}
