// ECM: exigir URL explícita para no enviar datos de prueba al Render EC4 por accidente.
const selected = process.env.EXPO_PUBLIC_API_URL?.trim()
if (!selected || !/^https?:\/\/[^/]+\/?$/.test(selected)) {
  throw new Error('Configura EXPO_PUBLIC_API_URL (sin /api) en .env.local antes de iniciar PetPass')
}
export const API_URL = selected.replace(/\/+$/, '')
