import { useRef,useState } from 'react'
import { StyleSheet,Text,View,Switch } from 'react-native'
import FormField from '../components/FormField'
import Button from '../components/Button'
import SelectField from '../components/SelectField'
import ScreenContainer from '../components/ScreenContainer'
import { useAuth } from '../auth/AuthContext'
import { colors,fonts,radius,shadows } from '../theme'
const ZONE_OPTIONS = [
  { label: 'Sopocachi', value: 'Sopocachi' },
  { label: 'Miraflores', value: 'Miraflores' },
  { label: 'Zona Sur', value: 'Zona Sur' },
  { label: 'El Alto', value: 'El Alto' },
  { label: 'Centro', value: 'Centro' },
]

function AvatarIcon() {
  return (
    <View style={styles.avatarIcon}>
      <View style={styles.avatarHead} />
      <View style={styles.avatarBody} />
    </View>
  )
}

function AccountScreen() {
  const { user,saveProfile,changePassword,logout }=useAuth()
  const [form,setForm]=useState(()=>({name:user.name,phone:user.phone,zone:user.zone,emergencyContact:user.emergencyContact,sharePhone:user.sharePhone,shareName:user.shareName}))
  const [passwords,setPasswords]=useState({currentPassword:'',newPassword:'',confirm:''})
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('')
  const pending=useRef(false)
  const change=field=>value=>setForm(old=>({...old,[field]:value}))
  const changePass=field=>value=>setPasswords(old=>({...old,[field]:value}))
  async function run(action){
    if(pending.current)return
    pending.current=true;setBusy(true);setError('');setMessage('')
    try{await action()}catch(e){setError(e.message||'No se pudo completar la operación')}
    finally{pending.current=false;setBusy(false)}
  }
  function save(){run(async()=>{
    const result=await saveProfile(form)
    setForm({name:result.name,phone:result.phone,zone:result.zone,emergencyContact:result.emergencyContact,sharePhone:result.sharePhone,shareName:result.shareName});setMessage('Datos guardados.')
  })}
  function updatePassword(){run(async()=>{
    if(passwords.newPassword!==passwords.confirm || passwords.newPassword.length<8 || passwords.newPassword.length>128)throw new Error('Confirma una contraseña nueva de 8 a 128 caracteres')
    await changePassword({currentPassword:passwords.currentPassword,newPassword:passwords.newPassword})
  })}
  return <ScreenContainer>
    <Text style={styles.title}>Mi Cuenta</Text>
    <View style={styles.card}>
      <View style={styles.avatarWrapper}><View style={styles.avatar}><AvatarIcon /></View></View>
      <Text style={styles.userName}>{user.name}</Text>
      <Text>Correo: {user.email} (no editable)</Text>
      <View style={styles.form}>
        <FormField label="Nombre completo" value={form.name} onChangeText={change('name')}/>
        <FormField label="Teléfono" value={form.phone} onChangeText={change('phone')} keyboardType="phone-pad"/>
        <SelectField label="Zona" value={form.zone} options={ZONE_OPTIONS} onChange={change('zone')}/>
        <FormField label="Otra zona (opcional)" value={form.zone} onChangeText={change('zone')}/>
        <FormField label="Contacto de emergencia" value={form.emergencyContact} onChangeText={change('emergencyContact')} keyboardType="phone-pad"/>
        <Text>Permitir nombre en perfil público</Text><Switch accessibilityLabel="Compartir nombre" value={form.shareName} onValueChange={change('shareName')}/>
        <Text>Permitir teléfono en perfil público (+591…)</Text><Switch accessibilityLabel="Compartir teléfono" value={form.sharePhone} onValueChange={change('sharePhone')}/>
        <Button onPress={save} disabled={busy}>Guardar datos</Button>
        <Text style={styles.userName}>Cambiar contraseña</Text>
        <FormField label="Contraseña actual" value={passwords.currentPassword} onChangeText={changePass('currentPassword')} secureTextEntry/>
        <FormField label="Nueva contraseña" value={passwords.newPassword} onChangeText={changePass('newPassword')} secureTextEntry/>
        <FormField label="Confirmar nueva contraseña" value={passwords.confirm} onChangeText={changePass('confirm')} secureTextEntry/>
        <Text>Al cambiarla se cerrarán todas tus sesiones.</Text>
        <Button onPress={updatePassword} disabled={busy}>Cambiar contraseña</Button>
        {!!error && <Text accessibilityRole="alert">{error}</Text>}{!!message && <Text>{message}</Text>}
        <Button variant="secondary" onPress={()=>run(logout)} disabled={busy}>Cerrar sesión</Button>
      </View>
    </View>
  </ScreenContainer>
}
const styles = StyleSheet.create({
  title: {
    marginTop: 4,
    marginBottom: 18,
    color: colors.text,
    fontFamily: fonts.displayBold,
    fontSize: 32,
    lineHeight: 38,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    paddingHorizontal: 22,
    paddingTop: 34,
    paddingBottom: 28,
    alignItems: 'center',
    borderRadius: 40,
    backgroundColor: colors.primary,
    ...shadows.card,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.white,
    borderRadius: radius.pill,
    backgroundColor: '#d9d9d9',
  },
  avatarIcon: {
    position: 'relative',
    width: 62,
    height: 62,
  },
  avatarHead: {
    position: 'absolute',
    top: 3,
    left: 19,
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: colors.text,
    borderRadius: radius.pill,
  },
  avatarBody: {
    position: 'absolute',
    left: 5,
    bottom: 4,
    width: 52,
    height: 27,
    borderWidth: 2,
    borderColor: colors.text,
    borderBottomWidth: 0,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  cameraButton: {
    position: 'absolute',
    right: -2,
    bottom: 2,
    width: 36,
    height: 36,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  cameraIcon: {
    width: 22,
    height: 22,
    tintColor: colors.orange,
  },
  userName: {
    marginTop: 6,
    marginBottom: 20,
    color: colors.white,
    fontFamily: fonts.displayBold,
    fontSize: 30,
    lineHeight: 36,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    gap: 12,
  },
  zoneHelp: {
    paddingHorizontal: 16,
    marginTop: -5,
    marginBottom: 4,
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    opacity: 0.9,
  },
  footer: {
    width: '100%',
    marginTop: 20,
    alignItems: 'center',
    gap: 12,
  },
  terms: {
    color: colors.orange,
    fontFamily: fonts.body,
    fontSize: 13,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
})

export default AccountScreen
