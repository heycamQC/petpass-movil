import { API_URL } from '../config'
let token = ''
let onUnauthorized = () => {}
export function getToken() { return token }
export function setToken(value) { token = value || '' }
export function setUnauthorizedHandler(handler) { onUnauthorized = handler }
export async function apiFetch(url, options = {}) {
  const target = url.startsWith('/api/') ? `${API_URL}${url}` : url
  if (!target.startsWith(`${API_URL}/api/`)) throw new Error('URL de API no autorizada')
  const path = target.slice(API_URL.length)
  const needsToken = /^\/api\/(auth\/(me|password|logout)(?:\?|$)|mascotas(?:\/|\?|$)|historial(?:\/|\?|$)|alertas(?:\/|\?|$))/.test(path)
  const sentToken = needsToken ? token : ''
  const headers = { ...options.headers, ...(sentToken ? {Authorization:`Bearer ${sentToken}`} : {}) }
  const controller = new AbortController()
  const timer = setTimeout(()=>controller.abort(),90000)
  try {
    const response = await fetch(target,{...options,headers,signal:options.signal || controller.signal})
    if (response.status === 401 && sentToken && token === sentToken) {
      setToken(''); onUnauthorized()
    }
    return response
  } finally { clearTimeout(timer) }
}
export async function authRequest(path,method='GET',body) {
  const response = await apiFetch(`/api/auth/${path}`,{method,
    ...(body === undefined ? {} : {headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})})
  if (response.status === 204) return null
  const result = await response.json().catch(()=>null)
  if (!response.ok || !result) { const error = new Error(result?.error || 'No se pudo completar la solicitud'); error.status = response.status; throw error }
  return result
}
