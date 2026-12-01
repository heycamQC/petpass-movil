import { API_URL } from '../config'

// PETPASS EC4 - PERFIL PUBLICO
//
// El carnet digital debe abrir el perfil de la
// mascota en PetPass Web, NO en la API Express.
//
// EXPO_PUBLIC_WEB_URL tiene prioridad.
//
// Para desarrollo local EC3, conservamos
// el respaldo IP:3000 -> IP:5173.
//
// Para Render, nunca inventamos la direccion
// web a partir de la URL de la API.

export function getPublicPetProfileUrl(petId) {
  // Validar el identificador de la mascota.
  const id = Number(petId)

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null
  }

  // Obtener la direccion configurada de PetPass Web.
  const configured =
    process.env.EXPO_PUBLIC_WEB_URL?.trim()

  // Respaldo permitido solamente para desarrollo local.
  const localFallback = /:3000\/?$/.test(API_URL)
    ? API_URL.replace(/:3000\/?$/, ':5173')
    : ''

  // Dar prioridad a la variable de entorno.
  const base = (configured || localFallback)
    .replace(/\/+$/, '')

  // No generar enlaces incorrectos.
  if (!/^https?:\/\/[^/]+$/i.test(base)) {
    return null
  }

  // Construir la ruta publica de la mascota.
  return `${base}/mascotas/${id}/perfil-publico`
}