// API publica de PetPass La Paz en Render.
// Funciona desde Wi-Fi o datos moviles sin depender de una computadora local.
// EAS puede establecer EXPO_PUBLIC_API_URL desde el ambiente preview.

const localFallback = 'https://petpass-la-paz-api.onrender.com'

const selected = process.env.EXPO_PUBLIC_API_URL?.trim() || localFallback

export const API_URL = selected.replace(/\/+$/, '')