export const API_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  'http://127.0.0.1:8000'

type ApiRequestOptions = Omit<RequestInit, 'headers'> & {
  headers?: Record<string, string>
  token?: string | null
}

function buildErrorMessage(payload: unknown): string {
  if (!payload || typeof payload !== 'object') return 'Erreur API'

  const maybeAny = payload as any
  if (typeof maybeAny.message === 'string' && maybeAny.message.trim()) {
    return maybeAny.message
  }

  const errors = maybeAny.errors
  if (errors && typeof errors === 'object') {
    const firstKey = Object.keys(errors)[0]
    const first = firstKey ? errors[firstKey]?.[0] : null
    if (typeof first === 'string' && first.trim()) return first
  }

  return 'Erreur API'
}

export async function apiJson<T>(path: string, options: ApiRequestOptions = {}) {
  const url = `${API_URL}${path.startsWith('/') ? path : `/${path}`}`

  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`)
  }

  const method = (options.method ?? 'GET').toUpperCase()
  const body = options.body

  if (body && !(body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(url, {
    ...options,
    method,
    headers,
  })

  const text = await response.text()
  let payload: unknown = null
  if (text) {
    try {
      payload = JSON.parse(text) as unknown
    } catch {
      payload = { message: text }
    }
  }

  if (!response.ok) {
    throw new Error(buildErrorMessage(payload))
  }

  return payload as T
}
