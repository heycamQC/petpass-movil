export const PUBLIC_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
export function getPublicPetProfileUrl(publicId) {
  if (typeof publicId !== 'string' || !PUBLIC_ID.test(publicId)) return null
  const base=(process.env.EXPO_PUBLIC_WEB_URL || '').trim().replace(/\/+$/,'')
  // Solo origen explícito; evita depender de la implementación parcial de URL en React Native.
  if(!/^https?:\/\/[a-z0-9.-]+(?::[0-9]{1,5})?$/i.test(base)) return null
  return `${base}/mascotas/${publicId}/perfil-publico`
}
