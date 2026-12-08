// Reglas de formulario compartidas por ambos clientes; la API sigue validando.
export const COUNTRY_OPTIONS = [
  { value: '591', label: 'Bolivia +591' },
  { value: '54', label: 'Argentina +54' },
  { value: '55', label: 'Brasil +55' },
  { value: '56', label: 'Chile +56' },
  { value: '51', label: 'Perú +51' },
  { value: 'other', label: 'Otro país (número completo)' },
]
export const OTHER_ZONE = '__other__'
export const ZONE_OPTIONS = [
  { value: '', label: 'Sin especificar' },
  ...['Centro', 'Sopocachi', 'Miraflores', 'Zona Sur', 'El Alto'].map(value => ({ value, label: value })),
  { value: OTHER_ZONE, label: 'Otra zona' },
]
const clean = value => String(value ?? '').trim().replace(/[\s()-]/g, '')
export function splitPhone(value = '') {
  const raw = clean(value)
  if (!raw.startsWith('+')) return { code: '591', number: raw }
  const match = COUNTRY_OPTIONS.find(o => o.value !== 'other' && raw.startsWith('+' + o.value))
  return match ? { code: match.value, number: raw.slice(match.value.length + 1) } : { code: 'other', number: raw }
}
export function changePhoneNumber(parts, value) {
  // Pegar un número internacional no duplica el prefijo.
  const raw = clean(value)
  if (parts.code !== 'other' && raw.startsWith('+')) return splitPhone(raw)
  if (parts.code === '591' && /^591\d{8}$/.test(raw)) return { ...parts, number: raw.slice(3) }
  return { ...parts, number: raw }
}
export function changePhoneCode(parts, code) {
  if (code === parts.code) return parts
  // No convertir silenciosamente un número internacional de otro país.
  if (code === 'other') return { code, number: parts.number ? '+' + parts.code + parts.number : '' }
  if (parts.code === 'other') {
    const prefix = '+' + code
    return { code, number: parts.number.startsWith(prefix) ? parts.number.slice(prefix.length) : '' }
  }
  return { code, number: parts.number }
}
export function phoneValue(parts, required = true) {
  const raw = clean(parts.number)
  if (!raw) {
    if (required) throw new Error('Introduce un número de teléfono.')
    return ''
  }
  const result = parts.code === 'other' ? raw : '+' + parts.code + raw
  if (!/^\+[1-9]\d{6,14}$/.test(result) || (parts.code !== 'other' && !/^\d+$/.test(raw))) {
    throw new Error('Usa un número internacional válido: + y entre 7 y 15 dígitos en total.')
  }
  return result
}
export function emailError(value) {
  const email = value.trim()
  return email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Introduce un correo válido.' : ''
}
export function nameError(value) {
  return !value.trim() || value.trim().length > 100 ? 'Introduce un nombre de hasta 100 caracteres.' : ''
}
export function passwordError(value) {
  return value.length < 8 || value.length > 128 ? 'Usa entre 8 y 128 caracteres.' : ''
}
export function registerErrors(form) {
  const errors = { name: nameError(form.name), email: emailError(form.email), password: passwordError(form.password), confirm: !form.confirmPassword || form.password !== form.confirmPassword ? 'Las contraseñas no coinciden.' : '' }
  try { phoneValue(form.phone) } catch (e) { errors.phone = e.message }
  return errors
}
export function profileForm(user) {
  const zone = user?.zone ?? ''
  const known = ZONE_OPTIONS.some(o => o.value === zone && o.value !== OTHER_ZONE)
  return { name: user?.name ?? '', phone: splitPhone(user?.phone), zone: known ? zone : OTHER_ZONE, otherZone: known ? '' : zone, emergencyContact: splitPhone(user?.emergencyContact), shareName: Boolean(user?.shareName), sharePhone: Boolean(user?.sharePhone) }
}
export function profileErrors(form) {
  const errors = { name: nameError(form.name) }
  try { phoneValue(form.phone) } catch (e) { errors.phone = e.message }
  try { phoneValue(form.emergencyContact, false) } catch (e) { errors.emergencyContact = e.message }
  if (form.zone === OTHER_ZONE && (!form.otherZone.trim() || form.otherZone.trim().length > 100)) errors.zone = 'Especifica tu zona (máximo 100 caracteres).'
  return errors
}
export function profileBody(form) {
  return { name: form.name.trim(), phone: phoneValue(form.phone), zone: form.zone === OTHER_ZONE ? form.otherZone.trim() : form.zone, emergencyContact: phoneValue(form.emergencyContact, false), shareName: form.shareName, sharePhone: form.sharePhone }
}
export function passwordErrors(form) {
  return { currentPassword: !form.currentPassword ? 'Introduce tu contraseña actual.' : '', newPassword: passwordError(form.newPassword) || (form.currentPassword === form.newPassword ? 'Elige una contraseña diferente.' : ''), confirm: !form.confirm || form.newPassword !== form.confirm ? 'Las contraseñas no coinciden.' : '' }
}
export const hasErrors = errors => Object.values(errors).some(Boolean)
export function errorMessage(error, fallback = 'No se pudo completar la operación.') {
  if (error?.name === 'AbortError' || error?.name === 'TimeoutError' || error instanceof TypeError) return 'No pudimos conectar con PetPass. Comprueba la conexión e inténtalo nuevamente.'
  return error?.message || fallback
}
