const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''

export async function apiFetch(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const url = path.startsWith('http') ? path : `${baseUrl}${path}`
  return fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    credentials: 'include',
  })
}
