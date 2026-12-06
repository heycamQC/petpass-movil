import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import ScreenContainer from '../components/ScreenContainer'
import { AuthNotice } from '../components/AuthFields'

import {
  colors,
  fonts,
  radius,
  shadows,
  spacing,
} from '../theme'

function ForgotPasswordScreen({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScreenContainer contentStyle={styles.container}>

        <View style={styles.card}>

          <Text style={styles.brand}>
            PetPass
          </Text>

          <Text style={styles.title}>
            ¿Olvidó su contraseña?
          </Text>

          <AuthNotice type="info">La recuperación por correo todavía no está disponible. No se ha enviado ninguna solicitud. Si tienes acceso a tu cuenta, cambia la contraseña desde Mi Cuenta.</AuthNotice>

          <Pressable
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.back}>
              Volver al inicio de sesión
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
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 30,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: colors.accent,
    padding: spacing.lg,
    gap: spacing.md,
    borderRadius: radius.lg,
    ...shadows.card,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    color: colors.textDark,
    textAlign: 'center',
  },
  title: {
    fontFamily: fonts.displayBold,
    color: colors.textDark,
    fontSize: 25,
    textAlign: 'center',
  },
  description: {
    fontFamily: fonts.body,
    color: colors.text,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
  success: {
    fontFamily: fonts.bodyMedium,
    color: colors.success,
    fontSize: 13,
    lineHeight: 20,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 14,
  },
  back: {
    textAlign: 'center',
    color: colors.textDark,
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    textDecorationLine: 'underline',
    paddingVertical: 8,
  },
})

export default ForgotPasswordScreen
