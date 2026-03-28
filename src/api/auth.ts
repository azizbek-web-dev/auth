export type LoginPayload = {
  email: string
  password: string
  remember?: boolean
}

/**
 * Temporary stub: succeeds only if password is `password123`.
 * Replace with Laravel, e.g.:
 *
 *   const res = await apiFetch('/api/login', {
 *     method: 'POST',
 *     body: JSON.stringify(body),
 *   })
 *   if (!res.ok) throw new Error((await res.json()).message ?? 'Login failed')
 */
export async function loginRequest(body: LoginPayload): Promise<void> {
  await new Promise((r) => setTimeout(r, 300))
  if (body.password === 'password123') return
  throw new Error('Password is incorrect')
}
