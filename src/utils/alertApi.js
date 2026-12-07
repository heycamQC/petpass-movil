import { apiFetch } from './apiClient'
import { API_URL } from '../config'

const REQUEST_TIMEOUT_MS = 90000

export async function sendAlertRequest(path, method, body) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  let response

  try {
    response = await apiFetch(`${API_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error('La solicitud tardó demasiado. Verifica la API y consulta las alertas antes de reintentar.')
    }
    throw new Error('No se pudo conectar con la API. ¿Está encendida?')
  } finally {
    clearTimeout(timeoutId)
  }

  if (response.status === 204 && response.ok) return null
  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('La API devolvió una respuesta inesperada.')
  }

  if (!response.ok) {
    throw new Error(result?.error || 'La API no pudo completar la operación.')
  }

  return result
}
