import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useRoute } from '@react-navigation/native'

import PetPassBottomNavigationLabeled
  from '../components/PetPassBottomNavigationLabeled'

import PetPassHeader from '../components/PetPassHeader'
import PetPassSideMenu from '../components/PetPassSideMenu'
import PetPassRouteBar from '../components/PetPassRouteBar'

import { colors } from '../theme'

function MainScreenLayout({
  children,
  navigation,
  currentRoute,
  activeSection = 'home',
}) {
  const [menuVisible, setMenuVisible] = useState(false)

  const route = useRoute()

  // Obtener el ID de la mascota de la pantalla actual.
  const petIdValue = Number(route.params?.id)

  const currentPetId =
    Number.isInteger(petIdValue) && petIdValue > 0
      ? petIdValue
      : null

  return (
    <View style={styles.layout}>
      {/* ENCABEZADO PRINCIPAL */}
      <PetPassHeader
        onMenuPress={() => setMenuVisible(true)}
      />

      {/* BOTÓN PARA VOLVER A MIS MASCOTAS */}
      <PetPassRouteBar
        navigation={navigation}
        currentRoute={currentRoute}
        currentPetId={currentPetId}
      />

      {/* CONTENIDO DE LA PANTALLA */}
      <View style={styles.content}>
        {children}
      </View>

      {/* NAVEGACIÓN INFERIOR */}
      <PetPassBottomNavigationLabeled
        navigation={navigation}
        activeSection={activeSection}
        currentRoute={currentRoute}
        currentPetId={currentPetId}
      />

      {/* MENÚ LATERAL */}
      <PetPassSideMenu
        visible={menuVisible}
        navigation={navigation}
        currentRoute={currentRoute}
        currentPetId={currentPetId}
        onClose={() => setMenuVisible(false)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    width: '100%',
  },
})

export default MainScreenLayout