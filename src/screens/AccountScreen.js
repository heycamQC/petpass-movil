import { useCallback, useRef, useState } from 'react'
import { StyleSheet, Switch, Text, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { AuthField, AuthNotice, AuthSelect, PhoneField } from '../components/AuthFields'
import Button from '../components/Button'
import ScreenContainer from '../components/ScreenContainer'
import { useAuth } from '../auth/AuthContext'
import { colors, fonts } from '../theme'
import { OTHER_ZONE, ZONE_OPTIONS, profileForm, profileErrors, profileBody, passwordErrors, hasErrors, errorMessage } from '../utils/authForms'

function AccountScreen() {
  const { user, refreshProfile, saveProfile, changePassword, logout } = useAuth()
  const [form, setForm] = useState(() => profileForm(user))
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [loading, setLoading] = useState(true)
  const [refreshError, setRefreshError] = useState('')
  const [busy, setBusy] = useState('')
  const [dirty, setDirty] = useState(false)
  const [profileFields, setProfileFields] = useState({})
  const [passFields, setPassFields] = useState({})
  const [profileError, setProfileError] = useState('')
  const [passError, setPassError] = useState('')
  const [logoutError, setLogoutError] = useState('')
  const [message, setMessage] = useState('')
  const dirtyRef = useRef(false)
  const operation = useRef('')

  // Cargar al entrar; conservar un borrador si el usuario vuelve a esta pantalla.
  const load = useCallback(async (discard = false) => {
    if (operation.current || (dirtyRef.current && !discard)) return
    operation.current = 'refresh'
    setLoading(true); setRefreshError(''); setMessage('')
    try {
      const fresh = await refreshProfile()
      setForm(profileForm(fresh))
      dirtyRef.current = false; setDirty(false)
      setProfileFields({}); setProfileError('')
    } catch (e) {
      setRefreshError(errorMessage(e, 'No se pudo actualizar el perfil.'))
    } finally {
      operation.current = ''; setLoading(false)
    }
  }, [refreshProfile])

  useFocusEffect(useCallback(() => { void load() }, [load]))

  function change(field, value) {
    if (operation.current) return
    dirtyRef.current = true; setDirty(true)
    setForm(old => ({ ...old, [field]: value }))
    setProfileFields(old => ({ ...old, [field === 'otherZone' ? 'zone' : field]: '' }))
    setProfileError(''); setMessage('')
  }
  function changePass(field, value) {
    if (operation.current) return
    setPasswords(old => ({ ...old, [field]: value }))
    setPassFields(old => ({ ...old, [field]: '', ...(field === 'newPassword' ? { confirm: '' } : {}) }))
    setPassError('')
  }
  async function run(kind, action, onError) {
    if (operation.current) return
    operation.current = kind; setBusy(kind); onError('')
    try { await action() } catch (e) { onError(errorMessage(e)) }
    finally { operation.current = ''; setBusy('') }
  }
  function save() {
    if (operation.current || refreshError) return
    const errors = profileErrors(form)
    setProfileFields(errors); setMessage(''); setProfileError('')
    if (hasErrors(errors)) return
    run('profile', async () => {
      const updated = await saveProfile(profileBody(form))
      setForm(profileForm(updated)); dirtyRef.current = false; setDirty(false)
      setMessage('Cambios guardados correctamente.')
    }, setProfileError)
  }
  function updatePassword() {
    if (operation.current) return
    const errors = passwordErrors(passwords)
    setPassFields(errors); setPassError('')
    if (hasErrors(errors)) return
    run('password', () => changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword }), setPassError)
  }
  const locked = loading || Boolean(busy)
  const profileLocked = locked || Boolean(refreshError)
  return <ScreenContainer contentStyle={styles.page}>
    <Text style={styles.title}>Mi Cuenta</Text>
    <View style={styles.hero}>
      <View style={styles.avatar}><Text style={styles.initial}>{user.name.trim().slice(0, 1).toUpperCase()}</Text></View>
      <Text style={styles.userName}>{user.name}</Text>
      <Text style={styles.heroHint}>Tutor de PetPass</Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.heading}>Datos personales</Text>
      {loading && <AuthNotice type="info">Actualizando tus datos…</AuthNotice>}
      <AuthNotice>{refreshError}</AuthNotice>
      {dirty && <Text style={styles.hint}>Tienes cambios sin guardar. Puedes guardarlos o descartarlos al actualizar.</Text>}
      <Button variant="secondary" disabled={locked} onPress={() => load(true)}>{dirty ? 'Descartar y actualizar' : 'Actualizar datos'}</Button>
      <AuthField label="Nombre completo *" value={form.name} onChangeText={v => change('name', v)} error={profileFields.name} disabled={profileLocked} maxLength={100}/>
      <AuthField label="Correo electrónico" value={user.email} readOnly hint="Vinculado a tu cuenta. No se puede modificar."/>
      <PhoneField label="Teléfono / WhatsApp *" value={form.phone} onChange={v => change('phone', v)} error={profileFields.phone} disabled={profileLocked}/>
      <AuthSelect label="Zona de residencia" value={form.zone} options={ZONE_OPTIONS} onChange={v => change('zone', v)} disabled={profileLocked}/>
      {form.zone === OTHER_ZONE && <AuthField label="Especifica tu zona" value={form.otherZone} onChangeText={v => change('otherZone', v)} error={profileFields.zone} disabled={profileLocked} maxLength={100} placeholder="Ej. Villa Fátima"/>}
      <PhoneField label="Contacto de emergencia (opcional)" value={form.emergencyContact} onChange={v => change('emergencyContact', v)} error={profileFields.emergencyContact} disabled={profileLocked} optional/>
    </View>
    <View style={styles.card}>
      <Text style={styles.heading}>Privacidad</Text>
      <Text style={styles.hint}>Elige qué información se podrá mostrar en el perfil público de tu mascota cuando esté habilitado.</Text>
      <View style={styles.switchRow}><Text style={styles.switchLabel}>Compartir mi nombre</Text><Switch accessibilityLabel="Compartir mi nombre" value={form.shareName} onValueChange={v => change('shareName', v)} disabled={profileLocked} trackColor={{true: colors.primaryDark}}/></View>
      <View style={styles.switchRow}><Text style={styles.switchLabel}>Compartir mi teléfono</Text><Switch accessibilityLabel="Compartir mi teléfono" value={form.sharePhone} onValueChange={v => change('sharePhone', v)} disabled={profileLocked} trackColor={{true: colors.primaryDark}}/></View>
      <AuthNotice>{profileError}</AuthNotice>

    </View>
          <Button onPress={save} disabled={profileLocked}>{busy === 'profile' ? 'Guardando…' : 'Guardar cambios'}</Button>
      <AuthNotice type="success">{message}</AuthNotice>
    <View style={styles.card}>
      <Text style={styles.heading}>Seguridad de la cuenta</Text>
      <Text style={styles.hint}>Al cambiar tu contraseña se cerrarán todas tus sesiones.</Text>
      <AuthField label="Contraseña actual" value={passwords.currentPassword} onChangeText={v => changePass('currentPassword', v)} password autoComplete="current-password" error={passFields.currentPassword} disabled={locked}/>
      <AuthField label="Nueva contraseña" value={passwords.newPassword} onChangeText={v => changePass('newPassword', v)} password autoComplete="new-password" hint="Entre 8 y 128 caracteres." error={passFields.newPassword} disabled={locked}/>
      <AuthField label="Confirmar nueva contraseña" value={passwords.confirm} onChangeText={v => changePass('confirm', v)} password autoComplete="new-password" error={passFields.confirm} disabled={locked}/>
      <AuthNotice>{passError}</AuthNotice>
      <Button onPress={updatePassword} disabled={locked}>{busy === 'password' ? 'Actualizando…' : 'Cambiar contraseña'}</Button>
    </View>
    <AuthNotice>{logoutError}</AuthNotice>
    <Button variant="secondary" onPress={() => run('logout', logout, setLogoutError)} disabled={locked}>{busy === 'logout' ? 'Cerrando…' : 'Cerrar sesión'}</Button>
  </ScreenContainer>
}
const styles = StyleSheet.create({
  page: { gap: 14, paddingBottom: 32 }, title: { color: colors.textDark, fontFamily: fonts.displayBold, fontSize: 30, textAlign: 'center' },
  hero: { backgroundColor: colors.primary, borderRadius: 28, padding: 18, alignItems: 'center', gap: 7 }, avatar: { width: 64, height: 64, backgroundColor: colors.white, borderRadius: 32, alignItems: 'center', justifyContent: 'center' }, initial: { color: colors.textDark, fontFamily: fonts.displayBold, fontSize: 30 }, userName: { color: '#302e25', fontFamily: fonts.displayBold, fontSize: 23, textAlign: 'center' }, heroHint: { color: '#302e25', fontFamily: fonts.body, fontSize: 13 },
  card: { backgroundColor: colors.white, borderRadius: 24, padding: 16, gap: 13, borderWidth: 1, borderColor: colors.border }, heading: { color: colors.textDark, fontFamily: fonts.displayBold, fontSize: 20 }, hint: { color: colors.text, fontFamily: fonts.body, fontSize: 12, lineHeight: 18 }, switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }, switchLabel: { flex: 1, color: colors.textDark, fontFamily: fonts.bodyMedium, fontSize: 14 },
})
export default AccountScreen
