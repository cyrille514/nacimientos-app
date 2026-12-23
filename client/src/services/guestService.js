const API = import.meta.env.VITE_API_URL.replace(/\/+$/, '')
const KEY = 'guestToken'
export const getGuestToken = () => sessionStorage.getItem(KEY)
export const saveGuestToken = token => sessionStorage.setItem(KEY, token)
export const clearGuestToken = () => sessionStorage.removeItem(KEY)

export async function guestRequest(path, { method = 'GET', body, token = getGuestToken() } = {}) {
  const res = await fetch(`${API}/guest${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  })
  if (res.status === 204) return null
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(data.error?.message || 'Error en la solicitud')
    error.status = res.status
    throw error
  }
  return data
}

