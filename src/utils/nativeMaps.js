import { Linking } from 'react-native'

// Solo las coordenadas verificadas generan una ruta; los demás lugares usan búsqueda por texto.

export function getPlaceMapsSearchUrl(place) {
  if (!place) return null
  if ((place.locationVerified === true || place.locationVerified === 1) && Number.isFinite(place.latitude) && Number.isFinite(place.longitude) && Math.abs(place.latitude) <= 90 && Math.abs(place.longitude) <= 180 && !(place.latitude === 0 && place.longitude === 0)) return `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`

  const parts = [place.name, place.address]
    .map((value) =>
      typeof value === 'string' ? value.trim() : ''
    )
    .filter(Boolean)

  // No buscar si el lugar no tiene información.
  if (!parts.length) return null

  // Agregar la ciudad como contexto de búsqueda.
  parts.push('La Paz, Bolivia')

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts.join(', '))}`
}


export async function openPlaceInMaps(place) {
  const url = getPlaceMapsSearchUrl(place)
  if (!url) throw new Error('Este lugar no tiene nombre ni dirección para buscar.')
  try {
    await Linking.openURL(url)
  } catch {
    throw new Error('No se pudo abrir Google Maps. Comprueba tu conexión.')
  }
}
