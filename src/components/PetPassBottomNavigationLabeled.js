import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import { PetPassIcon } from './PetPassBottomNavigation'

import {
  colors,
  fonts,
  shadows,
} from '../theme'

const TABS = [
  {
    id: 'qr',
    icon: 'grid',
    route: 'Mascotas',
    label: 'Mascotas',
  },
  {
    id: 'home',
    icon: 'home',
    route: 'Home',
    label: 'Inicio',
  },
  {
    id: 'map',
    icon: 'map',
    route: 'Mapa',
    label: 'Mapa',
  },
  {
    id: 'settings',
    icon: 'settings',
    route: 'Cuenta',
    label: 'Cuenta',
  },
]

const PET_ROUTES = [
  'Carnet',
  'Historial',
  'EditarMascota',
]

function PetPassBottomNavigationLabeled({
  navigation,
  activeSection = 'home',
  currentRoute,
  currentPetId,
}) {
  function openTab(tab) {
    if (tab.route === currentRoute) {
      return
    }

    // Conservar la mascota seleccionada
    // al regresar desde su carnet o historial.
    if (
      tab.route === 'Mascotas' &&
      PET_ROUTES.includes(currentRoute)
    ) {
      navigation.popTo(
        'Mascotas',
        currentPetId
          ? { selectedPetId: currentPetId }
          : undefined
      )

      return
    }

    navigation.navigate(tab.route)
  }

  return (
    <SafeAreaView
      edges={['bottom']}
      style={styles.safe}
    >
      <View style={styles.navigation}>
        {TABS.map((tab) => {
          const active =
            activeSection === tab.id

          return (
            <Pressable
              key={tab.id}
              onPress={() => openTab(tab)}
              accessibilityRole="button"
              accessibilityLabel={`Ir a ${tab.label}`}
              accessibilityState={{
                selected: active,
              }}
              style={({ pressed }) => [
                styles.item,
                pressed && styles.pressed,
              ]}
            >
              <PetPassIcon
                name={tab.icon}
                color={
                  active
                    ? colors.orange
                    : colors.orangeSoft
                }
                size={25}
              />

              <Text
                style={[
                  styles.label,
                  active && styles.activeLabel,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    width: '100%',
    backgroundColor: colors.yellowNav,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    ...shadows.soft,
  },

  navigation: {
    minHeight: 80,
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  item: {
    flex: 1,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  pressed: {
    opacity: 0.7,
  },

  label: {
    color: colors.brandDark,
    fontFamily: fonts.bodyMedium,
    fontSize: 10,
  },

  activeLabel: {
    color: colors.orange,
    fontFamily: fonts.bodyBold,
  },
})

export default PetPassBottomNavigationLabeled