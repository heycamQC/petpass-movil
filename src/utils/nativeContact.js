import { Linking } from 'react-native'
export function contactPhone(value) {
  const phone=String(value||'').trim().replace(/[\s()-]/g,'')
  return /^\+[1-9]\d{6,14}$/.test(phone)?phone:null
}
export async function openPhoneDialer(phone) {
  const number=contactPhone(phone)
  if(!number)throw new Error('No hay un teléfono internacional válido disponible.')
  await Linking.openURL(`tel:${number}`)
}
export async function openWhatsApp(phone,message) {
  const number=contactPhone(phone)
  if(!number)throw new Error('No hay un teléfono internacional válido disponible.')
  await Linking.openURL(`https://wa.me/${number.slice(1)}?text=${encodeURIComponent(message)}`)
}
export function locationLink({latitude,longitude}) {
  if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180)throw new Error('Coordenadas inválidas.')
  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
}
