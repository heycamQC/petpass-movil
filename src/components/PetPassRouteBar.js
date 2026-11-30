import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { colors, fonts } from '../theme'

const TITLES = {
  Carnet: 'Carnet digital',
  Historial: 'Historial médico',
  EditarMascota: 'Editar mascota',
  RegistrarMascota: 'Registrar mascota',
}

function PetPassRouteBar({
  navigation,
  currentRoute,
  currentPetId,
}) {
  const title = TITLES[currentRoute]

  // No mostrar esta barra en Inicio,
  // Mis mascotas, Mapa o Cuenta.
  if (!title) return null

  function backToPets() {
    const params = currentPetId
      ? { selectedPetId: currentPetId }
      : undefined

    // Regresar a Mis mascotas conservando la selección.
    navigation.popTo('Mascotas', params)
  }

  return (
    <View style={styles.bar}>
      <Pressable
        onPress={backToPets}
        accessibilityRole="button"
        accessibilityLabel="Volver a Mis mascotas"
        hitSlop={8}
        style={({ pressed }) => [
          styles.back,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.backText}>
          ‹ Mis mascotas
        </Text>
      </Pressable>

      <Text
        style={styles.current}
        numberOfLines={1}
      >
        {title}
        {currentPetId
          ? ` · PP-${currentPetId}`
          : ''}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 42,
    paddingVertical: 8,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.background,
  },

  back: {
    minHeight: 32,
    justifyContent: 'center',
  },

  backText: {
    color: colors.blueDark,
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
  },

  current: {
    maxWidth: '53%',
    color: colors.muted,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    textAlign: 'right',
  },

  pressed: {
    opacity: 0.65,
  },
})

export default PetPassRouteBar