import { getPublicPetProfileUrl, PUBLIC_ID } from './publicProfileUrl'
export function getPublicIdFromPetPassQR(rawText) {
  if (typeof rawText !== 'string') return null
  const given=rawText.trim().replace(/\/$/,'')
  const match=given.match(/\/mascotas\/([^/]+)\/perfil-publico$/)
  if (!match || !PUBLIC_ID.test(match[1])) return null
  return given===getPublicPetProfileUrl(match[1]) ? match[1] : null
}
