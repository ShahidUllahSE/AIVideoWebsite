/**
 * API layer — swap implementations for real backends.
 * All methods currently mock with localStorage / delays.
 *
 * Set VITE_API_BASE_URL when wiring a real server.
 */
export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? ''

export class ApiError extends Error {
  status: number

  constructor(message: string, status = 400) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiDelay(ms = 400) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

/** Future: authenticated fetch wrapper */
export async function apiFetch(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  if (!API_BASE_URL) {
    throw new ApiError(
      'API base URL not configured. Set VITE_API_BASE_URL or keep using mock APIs.',
      503,
    )
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })
  return response
}
