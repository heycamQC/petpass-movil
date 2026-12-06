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
import FormField from '../components/FormField'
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
  phone: '',
  password: '',
  confirmPassword: '',
}

function RegisterTutorScreen({ navigation }) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const [busy,setBusy] = useState(false)
  const pending=useRef(false)

  function change(field, value) {
    setFormData((old) => ({
      ...old,
      [field]: value,
    }))

    setError('')
  }

  async function handleSubmit() {
    if(pending.current) return
    const {name,email,phone,password,confirmPassword}=formData
    if(!name.trim() || !email.trim() || !phone.trim() || password.length<8 || password.length>128){setError('Completa los datos y una contraseña de 8 a 128 caracteres');return}
    if(password!==confirmPassword){setError('Las contraseñas no coinciden');return}
    pending.current=true;setBusy(true);setError('')
    try {await register({name,email,phone,password})} catch(e){setError(e.message || 'No se pudo registrar')}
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

          <FormField
            label="Nombre completo *"
            value={formData.name}
            placeholder="Ej. Ana Pérez"
            onChangeText={(v) => change('name', v)}
          />

          <FormField
            label="Correo electrónico *"
            value={formData.email}
            keyboardType="email-address"
            placeholder="ejemplo@correo.com"
            onChangeText={(v) => change('email', v)}
          />

          <FormField
            label="Teléfono / WhatsApp"
            value={formData.phone}
            keyboardType="phone-pad"
            placeholder="+591 ..."
            onChangeText={(v) => change('phone', v)}
          />

          <FormField
            label="Contraseña *"
            value={formData.password}
            secureTextEntry
            placeholder="Contraseña"
            onChangeText={(v) => change('password', v)}
          />

          <FormField
            label="Confirmar contraseña"
            value={formData.confirmPassword}
            secureTextEntry
            placeholder="Repite tu contraseña"
            onChangeText={(v) => change('confirmPassword', v)}
          />

          {!!error && (
            <Text style={styles.error}>
              {error}
            </Text>
          )}

          <Button onPress={handleSubmit} disabled={busy}>
            {busy ? "Registrando…" : "Registrarme"}
          </Button>

          <Pressable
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
