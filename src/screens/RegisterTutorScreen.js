import { useRef, useState } from 'react'

import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import Button from '../components/Button'
import { AuthField, PhoneField, AuthNotice } from '../components/AuthFields'
import { splitPhone, phoneValue, registerErrors, hasErrors, errorMessage } from '../utils/authForms'
import ScreenContainer from '../components/ScreenContainer'

import {
  colors,
  fonts,
  radius,
  shadows,
  spacing,
} from '../theme'

import { useAuth } from '../auth/AuthContext'

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: splitPhone(),
  password: '',
  confirmPassword: '',
}

function RegisterTutorScreen({ navigation }) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [error, setError] = useState('')
  const [fields, setFields] = useState({})
  const { register } = useAuth()
  const [busy,setBusy] = useState(false)
  const pending=useRef(false)

  function change(field, value) {
    setFormData((old) => ({
      ...old,
      [field]: value,
    }))

    setError('')
    setFields(old => ({ ...old, [field === 'confirmPassword' ? 'confirm' : field]: '', ...(field === 'password' ? { confirm: '' } : {}) }))
  }

  async function handleSubmit() {
    if(pending.current) return
    const errors = registerErrors(formData)
    setFields(errors); setError('')
    if (hasErrors(errors)) return
    const { name, email, phone, password } = formData
    pending.current=true;setBusy(true)
    try {await register({name: name.trim(),email: email.trim(),phone: phoneValue(phone),password})} catch(e){setError(errorMessage(e, 'No se pudo registrar.'))}
    finally {pending.current=false;setBusy(false)}
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScreenContainer
        contentStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.brand}>
            PetPass
          </Text>

          <Text style={styles.title}>
            Registro de Tutor
          </Text>

          <Text style={styles.subtitle}>
            Crea tu perfil para gestionar la vida de tu mascota
          </Text>
        </View>

        <View style={styles.card}>

          <AuthField label="Nombre completo *" value={formData.name} onChangeText={v => change('name', v)} placeholder="Ej. Ana Pérez" error={fields.name} disabled={busy} maxLength={100}/>
          <AuthField label="Correo electrónico *" value={formData.email} onChangeText={v => change('email', v)} keyboardType="email-address" autoComplete="email" placeholder="ejemplo@correo.com" error={fields.email} disabled={busy}/>
          <PhoneField label="Teléfono / WhatsApp *" value={formData.phone} onChange={v => change('phone', v)} error={fields.phone} disabled={busy}/>
          <AuthField label="Contraseña *" value={formData.password} onChangeText={v => change('password', v)} password autoComplete="new-password" hint="Entre 8 y 128 caracteres." error={fields.password} disabled={busy}/>
          <AuthField label="Confirmar contraseña *" value={formData.confirmPassword} onChangeText={v => change('confirmPassword', v)} password autoComplete="new-password" error={fields.confirm} disabled={busy}/>
          <AuthNotice>{error}</AuthNotice>

          <Button onPress={handleSubmit} disabled={busy}>
            {busy ? "Registrando…" : "Registrarme"}
          </Button>

          <Pressable
            disabled={busy}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.back}>
              ¿Ya tienes cuenta? Inicia sesión
            </Text>
          </Pressable>

        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 80,
  },
  header: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  brand: {
    color: colors.primaryDark,
    fontFamily: fonts.displayBold,
    fontSize: 30,
  },
  title: {
    color: colors.textDark,
    fontFamily: fonts.displayBold,
    fontSize: 27,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
  },
  card: {
    gap: spacing.md,
    borderRadius: radius.lg,
    padding: 20,
    backgroundColor: colors.accent,
    ...shadows.soft,
  },
  error: {
    color: colors.danger,
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
  },
  notice: {
    padding: 12,
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: radius.sm,
  },
  noticeText: {
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    lineHeight: 19,
  },
  back: {
    color: colors.textDark,
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
    paddingVertical: 8,
  },
})

export default RegisterTutorScreen
