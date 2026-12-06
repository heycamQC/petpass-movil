import { useRef, useState } from 'react'

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import Button from '../components/Button'
import { AuthField, AuthNotice } from '../components/AuthFields'
import { emailError, errorMessage } from '../utils/authForms'

import {
  colors,
  fonts,
  shadows,
} from '../theme'

import { useAuth } from '../auth/AuthContext'
function LoginScreen({ navigation }) {
  const { login,storageWarning } = useAuth()
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [fields, setFields] = useState({})
  const pending=useRef(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] =
    useState('')

  const { height } = useWindowDimensions()

  const compact = height < 700

  const handleLogin = async () => {
    if(pending.current) return
    const errors = { email: emailError(email), password: !password ? 'Introduce tu contraseña.' : '' }
    setFields(errors); setError('')
    if (errors.email || errors.password) return
    pending.current=true;setBusy(true)
    try {await login({email: email.trim(),password})} catch(e){setError(errorMessage(e, 'No se pudo iniciar sesión.'))}
    finally {pending.current=false;setBusy(false)}
  }

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={styles.page}
    >
      <View style={styles.yellowBlob} />
      <View style={styles.orangeBlob} />
      <View style={styles.blueBlob} />

      <KeyboardAvoidingView
      style={styles.keyboardArea}
      enabled={Platform.OS === 'ios'}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.wrapper}>
        <View style={styles.brand}>
          <Text
            style={[
              styles.brandText,
              compact && styles.brandTextCompact,
            ]}
          >
            PetPass
          </Text>
        </View>

        <View
          style={[
            styles.box,
            compact && styles.boxCompact,
          ]}
        >
          <Text style={styles.title}>
            LOGIN
          </Text>

          <View style={styles.form}>
            <AuthField label="Correo electrónico" dark value={email} onChangeText={v => {setEmail(v);setFields(old => ({...old,email: ''}));setError('')}} placeholder="Correo" keyboardType="email-address" autoComplete="email" error={fields.email} disabled={busy}/>

            <AuthField label="Contraseña" dark value={password} onChangeText={v => {setPassword(v);setFields(old => ({...old,password: ''}));setError('')}} placeholder="Contraseña" password autoComplete="current-password" error={fields.password} disabled={busy}/>

            <Pressable
              disabled={busy}
              onPress={() => navigation.navigate('RecuperarContrasena')}
              style={styles.textAction}
            >
              <Text style={styles.textActionText}>
                Restablecer contraseña
              </Text>
            </Pressable>

            <AuthNotice>{error}</AuthNotice>
            <AuthNotice type="info">{storageWarning}</AuthNotice>
            <Button onPress={handleLogin} disabled={busy}>
              {busy ? 'Ingresando…' : 'Iniciar sesión'}
            </Button>

            <Pressable
              disabled={busy}
              onPress={() => navigation.navigate('RegistroTutor')}
              style={styles.registerAction}
            >
              <Text style={styles.registerText}>
                ¿Aún no tienes cuenta? Regístrate
              </Text>
            </Pressable>
            <Button variant="secondary" disabled={busy} onPress={()=>navigation.navigate('EscanearQR')}>Escanear QR como visitante</Button>
          </View>
        </View>
      </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.backgroundSoft,
    overflow: 'hidden',
  },
  keyboardArea: {
  flex: 1,
  width: '100%',
  },

  scroll: {
    flex: 1,
    width: '100%',
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },

  yellowBlob: {
    position: 'absolute',
    top: -85,
    left: -65,
    width: 280,
    height: 280,
    borderTopLeftRadius: 140,
    borderTopRightRadius: 120,
    borderBottomLeftRadius: 110,
    borderBottomRightRadius: 150,
    backgroundColor: colors.yellowSoft,
    transform: [{ rotate: '-12deg' }],
  },
  orangeBlob: {
    position: 'absolute',
    top: 180,
    right: -70,
    width: 270,
    height: 260,
    borderTopLeftRadius: 155,
    borderTopRightRadius: 100,
    borderBottomLeftRadius: 120,
    borderBottomRightRadius: 150,
    backgroundColor: colors.orangeSoft,
    transform: [{ rotate: '18deg' }],
  },
  blueBlob: {
    position: 'absolute',
    bottom: -110,
    left: -65,
    width: 320,
    height: 390,
    borderTopLeftRadius: 180,
    borderTopRightRadius: 150,
    borderBottomLeftRadius: 130,
    borderBottomRightRadius: 190,
    backgroundColor: colors.blueSoft,
    transform: [{ rotate: '-8deg' }],
  },
  wrapper: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    zIndex: 2,
  },
  wrapperCompact: {
    transform: [{ scale: 0.94 }],
  },
  brand: {
    marginBottom: 24,
    alignItems: 'center',
  },
  brandText: {
    color: colors.brandDark,
    fontFamily: fonts.displayExtraBold,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: 0.5,
  },
  brandTextCompact: {
    fontSize: 33,
  },
  box: {
    width: '100%',
    paddingHorizontal: 28,
    paddingVertical: 32,
    borderRadius: 36,
    backgroundColor: colors.darkCard,
    ...shadows.card,
  },
  boxCompact: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  title: {
    marginBottom: 20,
    color: colors.white,
    fontFamily: fonts.displayExtraBold,
    fontSize: 26,
    letterSpacing: 2,
    textAlign: 'center',
  },
  form: {
    gap: 14,
  },
  textAction: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  textActionText: {
    color: '#e0e0e0',
    fontFamily: fonts.body,
    fontSize: 12,
  },
  registerAction: {
    alignSelf: 'center',
    marginTop: 4,
  },
  registerText: {
    color: '#e0e0e0',
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
  },
})

export default LoginScreen
