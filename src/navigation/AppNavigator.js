import { ActivityIndicator, Text, View } from 'react-native'
import Button from '../components/Button'
import { useAuth } from '../auth/AuthContext'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import MainScreenLayout from '../layouts/MainScreenLayout'

import OnboardingScreen from '../screens/OnboardingScreen'
import LoginScreen from '../screens/LoginScreen'
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen'
import RegisterTutorScreen from '../screens/RegisterTutorScreen'
import HomeScreen from '../screens/HomeScreen'
import PetsScreen from '../screens/PetsScreen'
import RegisterPetScreen from '../screens/RegisterPetScreen'
import DigitalCardScreen from '../screens/DigitalCardScreen'
import QRScannerScreen from '../screens/QRScannerScreen'
import MedicalHistoryScreen from '../screens/MedicalHistoryScreen'
import EditPetScreen from '../screens/EditPetScreen'
import PublicPetProfileScreen from '../screens/PublicPetProfileScreen'
import AlertsScreen from '../screens/AlertsScreen'
import MapScreen from '../screens/MapScreen'
import AccountScreen from '../screens/AccountScreen'

import { colors } from '../theme'

const Stack = createNativeStackNavigator()

function MainRoute({
  children,
  navigation,
  route,
  activeSection,
}) {
  return (
    <MainScreenLayout
      navigation={navigation}
      currentRoute={route.name}
      activeSection={activeSection}
    >
      {children}
    </MainScreenLayout>
  )
}

function AppNavigator() {
  const { user,status,retry } = useAuth()
  if (status === 'loading') return <View style={{flex:1,justifyContent:'center'}}><ActivityIndicator /></View>
  if (status === 'offline') return <View style={{flex:1,justifyContent:'center',padding:24,gap:16}}><Text>No se pudo validar tu sesión. Comprueba la conexión.</Text><Button onPress={retry}>Reintentar</Button></View>
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={user ? "Home" : "Onboarding"}
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        {!user ? <Stack.Group navigationKey="guest">
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="RecuperarContrasena" component={ForgotPasswordScreen} />
          <Stack.Screen name="RegistroTutor" component={RegisterTutorScreen} />
        </Stack.Group> : <Stack.Group navigationKey="private">
        <Stack.Screen name="Home">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="home"
            >
              <HomeScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Mascotas">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="qr"
            >
              <PetsScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="RegistrarMascota">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="qr"
            >
              <RegisterPetScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Carnet">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="qr"
            >
              <DigitalCardScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Historial">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="qr"
            >
              <MedicalHistoryScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="EditarMascota">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="qr"
            >
              <EditPetScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Alertas">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="home"
            >
              <AlertsScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Mapa">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="map"
            >
              <MapScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>

        <Stack.Screen name="Cuenta">
          {(props) => (
            <MainRoute
              {...props}
              activeSection="settings"
            >
              <AccountScreen {...props} />
            </MainRoute>
          )}
        </Stack.Screen>
        </Stack.Group>}
        <Stack.Group navigationKey={user ? "public-signed-in" : "public-guest"}>
        <Stack.Screen
          name="EscanearQR"
          component={QRScannerScreen}
        />
        <Stack.Screen
          name="PerfilPublico"
          component={PublicPetProfileScreen}
        />

        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator
