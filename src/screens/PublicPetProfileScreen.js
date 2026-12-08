import { useCallback, useRef, useState } from 'react'

import {
  Alert,
  Linking,
  Modal,
  ScrollView,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { Image } from 'expo-image'
import { useFocusEffect } from '@react-navigation/native'
import {
  SafeAreaView,
} from 'react-native-safe-area-context'

import Button from '../components/Button'
import Message from '../components/Message'
import ScreenContainer from '../components/ScreenContainer'
import { API_URL } from '../config'
import useApi from '../hooks/useApi'
import { getPetPhotoSource } from '../utils/petPhoto'
import { PUBLIC_ID } from '../utils/publicProfileUrl'
import { contactPhone, openPhoneDialer, openWhatsApp, locationLink } from '../utils/nativeContact'
import { getMyCurrentLocation } from '../utils/nativeLocation'
import OnboardingConfetti
  from '../components/decorative/OnboardingConfetti'

import {
  colors,
  fonts,
  radius,
  shadows,
} from '../theme'

function PublicPetProfileScreen({ navigation, route }) {
  const publicId = route.params?.publicId
  const validId = typeof publicId === 'string' && PUBLIC_ID.test(publicId)
  const url = validId ? `${API_URL}/api/publico/mascotas/${publicId}` : null
  const { data: pet, loading, error, refetch } = useApi(url)
  const firstFocus = useRef(true)
  const actionLock = useRef(false)
  const revision = useRef(0)
  const [locationModalVisible, setLocationModalVisible] = useState(false)
  const [successModalVisible, setSuccessModalVisible] = useState(false)
  const [gps, setGps] = useState('')
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const phone = contactPhone(pet?.tutor?.phone)
  const message = `Hola, vi el perfil PetPass de ${pet?.name || 'tu mascota'}.`

  useFocusEffect(useCallback(() => {
    if (firstFocus.current) firstFocus.current = false
    else if (validId) refetch()
    setGps('')
    setActionError('')
    setLocationModalVisible(false)
    setSuccessModalVisible(false)
    return () => { revision.current += 1 }
  }, [refetch, validId, publicId]))

  async function runAction(work) {
    if (actionLock.current) return
    actionLock.current = true
    const current = revision.current
    setBusy(true)
    setActionError('')
    try {
      await work(current)
    } catch (err) {
      if (revision.current === current) {
        const detail = err.message || 'No se pudo completar la acción.'
        setActionError(detail)
        Alert.alert('PetPass', detail)
      }
    } finally {
      actionLock.current = false
      setBusy(false)
    }
  }

  function handleCallTutor() {
    if (phone) runAction(() => openPhoneDialer(phone))
  }

  function handleWhatsApp() {
    if (phone) runAction(() => openWhatsApp(phone, message))
  }

  function handleAllowLocation() {
    if (!phone) return
    setGps('')
    setLocationModalVisible(false)
    runAction(async (current) => {
      const link = locationLink(await getMyCurrentLocation())
      if (revision.current !== current) return
      setGps(link)
      setSuccessModalVisible(true)
    })
  }

  function handleShareLocation() {
    if (!phone || !gps) return
    const current = revision.current
    Alert.alert('Compartir ubicación', 'Se abrirá WhatsApp con un mensaje preparado. Tú decides si lo envías.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Continuar', onPress: () => {
        if (revision.current !== current) return
        setSuccessModalVisible(false)
        runAction(() => openWhatsApp(phone, `${message} Mi ubicación: ${gps}`))
      } },
    ])
  }

  if (!validId) {
    return (
      <ScreenContainer>
        <Message error="Carnet antiguo o inválido. Solicita un QR actualizado." />
        <Button variant="secondary" onPress={() => navigation.goBack()}>
          Volver al carnet
        </Button>
      </ScreenContainer>
    )
  }

  if (loading || error || !pet) {
    return (
      <ScreenContainer>
        <Message loading={loading} error={error || (!loading ? 'No se encontró la mascota.' : '')} />
        {!loading && <Button variant="secondary" onPress={refetch}>Reintentar</Button>}
        <Button variant="secondary" onPress={() => navigation.goBack()}>
          Volver al carnet
        </Button>
      </ScreenContainer>
    )
  }

  const photoSource = getPetPhotoSource(pet.photo)
  const photoFallback = pet.species === 'Gato' ? '🐱' : '🐶'

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safePage}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
      <View pointerEvents="none" style={styles.confetti}>
        <OnboardingConfetti />
      </View>

      <View style={styles.card}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backLink}>
          <Text style={styles.backText}>← Volver al carnet</Text>
        </Pressable>
        <View style={styles.info}>
          <View style={styles.photoContainer}>
            {photoSource ? (
              <Image source={photoSource} contentFit="cover" style={styles.photo} />
            ) : (
              <Text style={styles.photoFallbackText}>{photoFallback}</Text>
            )}
          </View>

          <Text style={styles.title}>
            {pet.status === 'lost'
              ? '¡Estoy perdido!'
              : `Hola, soy ${pet.name}`}
          </Text>

          <Text style={styles.subtitle}>
            {pet.status === 'lost'
              ? 'Ayúdame a volver a casa'
              : 'Este es mi perfil público de PetPass'}
          </Text>

          <View style={styles.petData}>
            <Text style={styles.dataText}>
              <Text style={styles.bold}>
                Nombre:{' '}
              </Text>

              {pet.name}
            </Text>

            <Text style={styles.dataText}>
              <Text style={styles.bold}>
                Especie:{' '}
              </Text>

              {pet.species}
            </Text>

            <Text style={styles.dataText}>
              <Text style={styles.bold}>
                Raza:{' '}
              </Text>

              {pet.breed || 'Raza no registrada'}
            </Text>
          </View>
        </View>

        <View style={styles.petData}>
          {!!pet.color && <Text style={styles.dataText}>Color: {pet.color}</Text>}
          <Text style={styles.dataText}>{pet.tutor?.name ? `Tutor: ${pet.tutor.name}` : 'Nombre del tutor no compartido'}</Text>
          {!!phone && <Text style={styles.dataText}>Teléfono: {phone}</Text>}
        </View>

        {pet.status !== 'lost' && (
          <View style={styles.safeMessage}>
            <View style={styles.safeIcon}><Text style={styles.safeIconText}>✓</Text></View>
            <Text style={styles.safeText}>Esta mascota no está reportada como perdida.</Text>
          </View>
        )}

        {phone ? (
          <View style={styles.actions}>
            <Button variant="danger" disabled={busy} onPress={() => setLocationModalVisible(true)}>
              {busy ? 'Procesando…' : 'Preparar mi ubicación'}
            </Button>
            <Pressable
              disabled={busy}
              onPress={handleCallTutor}
              accessibilityRole="button"
              accessibilityLabel="Llamar al tutor"
              style={({ pressed }) => [styles.callButton, pressed && styles.pressed, busy && { opacity: 0.5 }]}
            >
              <Text style={styles.callButtonText}>Llamar al tutor</Text>
            </Pressable>
            <Button variant="secondary" disabled={busy} onPress={handleWhatsApp}>WhatsApp</Button>
          </View>
        ) : (
          <View style={styles.safeMessage}>
            <Text style={styles.safeText}>El tutor no autorizó compartir su teléfono.</Text>
          </View>
        )}
        {!!actionError && <Message error={actionError} />}
      </View>

      <Modal
        visible={locationModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setLocationModalVisible(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.permissionModal}>
            <Pressable
              onPress={() =>
                setLocationModalVisible(false)
              }
              style={styles.modalClose}
            >
              <Text style={styles.modalCloseText}>
                ×
              </Text>
            </Pressable>

            <Text style={styles.modalTitle}>
              Ubicación
            </Text>

            <View style={styles.modalInner}>
              <Text style={styles.modalBadge}>
                GPS
              </Text>

              <Text style={styles.modalInnerText}>
                PetPass solicitará tu ubicación actual. Podrás revisarla antes de decidir si la compartes.
              </Text>
            </View>

            <Pressable
              onPress={handleAllowLocation}
              style={styles.modalAction}
            >
              <Text style={styles.modalActionText}>
                Permitir ubicación
              </Text>
            </Pressable>

            <Pressable
              onPress={() =>
                setLocationModalVisible(false)
              }
            >
              <Text style={styles.rejectText}>
                Rechazar
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        visible={successModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setSuccessModalVisible(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successModal}>
            <Text style={styles.modalTitle}>
              Ubicación preparada
            </Text>

            <View style={styles.modalInner}>
              <Text style={styles.successIcon}>
                ✓
              </Text>

              <Text style={styles.modalInnerText}>
                Revisa tu ubicación en Maps. No se envió nada automáticamente.
              </Text>
            </View>

            <Pressable disabled={busy || !gps} onPress={() => runAction(() => Linking.openURL(gps))} style={styles.modalAction}>
              <Text style={styles.modalActionText}>Ver en Maps</Text>
            </Pressable>
            <Pressable disabled={busy || !phone || !gps} onPress={handleShareLocation} style={styles.modalAction}>
              <Text style={styles.modalActionText}>Abrir WhatsApp con ubicación</Text>
            </Pressable>
            <Pressable onPress={() => setSuccessModalVisible(false)}>
              <Text style={styles.rejectText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safePage: { flex: 1, backgroundColor: colors.background },
  callPage: { flex: 1, paddingHorizontal: 20, paddingVertical: 28,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    backgroundColor: colors.background },
  backLink: { alignSelf: 'flex-start', paddingVertical: 6 },
  backText: { color: colors.textDark, fontFamily: fonts.bodySemiBold, fontSize: 13 },
  photoFallbackText: { textAlign: 'center', textAlignVertical: 'center', fontSize: 62,
    height: '100%', paddingTop: 36 },
  demoNote: { color: colors.text, textAlign: 'center', fontFamily: fonts.bodyMedium,
    fontSize: 12, marginVertical: 12 },

  page: {
    flexGrow: 1,

    paddingHorizontal: 20,
    paddingVertical: 28,

    alignItems: 'center',
    justifyContent: 'center',

    overflow: 'hidden',

    backgroundColor: colors.background,
  },

  confetti: {
    ...StyleSheet.absoluteFillObject,

    opacity: 0.55,
  },

  card: {
    position: 'relative',

    width: '100%',
    maxWidth: 380,

    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 24,

    gap: 18,

    borderRadius: 36,

    backgroundColor: colors.primary,

    ...shadows.card,

    zIndex: 2,
  },

  info: {
    width: '100%',
  },

  photoContainer: {
    width: '100%',
    height: 190,

    overflow: 'hidden',

    borderRadius: 26,

    backgroundColor:
      'rgba(250,248,241,0.16)',

    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 3,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  title: {
    marginTop: 15,

    color: colors.text,

    fontFamily: fonts.displayExtraBold,
    fontSize: 27,

    lineHeight: 30,
    textAlign: 'center',
  },

  subtitle: {
    marginTop: 3,
    marginBottom: 10,

    color: colors.text,

    fontFamily: fonts.bodySemiBold,
    fontSize: 14,

    textAlign: 'center',
  },

  petData: {
    alignItems: 'center',

    gap: 4,
  },

  dataText: {
    color: colors.text,

    fontFamily: fonts.body,
    fontSize: 13.5,

    textAlign: 'center',
  },

  bold: {
    fontFamily: fonts.bodyBold,
  },

  actions: {
    gap: 10,
  },

  callButton: {
    width: '100%',
    minHeight: 50,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 2,
    borderColor: colors.orange,

    borderRadius: radius.pill,

    backgroundColor: colors.white,
  },

  callButtonText: {
    color: colors.orange,

    fontFamily: fonts.displayBold,
    fontSize: 16,
  },

  safeMessage: {
    paddingHorizontal: 16,
    paddingVertical: 13,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 8,

    borderRadius: 20,

    backgroundColor: colors.background,
  },

  safeIcon: {
    width: 24,
    height: 24,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.pill,

    backgroundColor: colors.primary,
  },

  safeIconText: {
    color: colors.white,

    fontFamily: fonts.bodyBold,
  },

  safeText: {
    flex: 1,

    color: colors.text,

    fontFamily: fonts.body,
    fontSize: 12.5,

    lineHeight: 18,
  },

  callCard: {
    width: '100%',
    maxWidth: 380,

    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 36,

    alignItems: 'center',

    borderRadius: 36,

    backgroundColor: colors.orange,

    ...shadows.orange,

    zIndex: 2,
  },

  callAvatar: {
    width: 126,
    height: 126,

    marginBottom: 14,

    overflow: 'hidden',

    borderWidth: 4,
    borderColor: colors.white,

    borderRadius: radius.pill,

    backgroundColor: colors.background,
  },

  callTitle: {
    marginBottom: 6,

    color: colors.text,

    fontFamily: fonts.displayExtraBold,
    fontSize: 27,

    textAlign: 'center',
  },

  callSubtitle: {
    marginBottom: 28,

    color: colors.text,

    fontFamily: fonts.body,
    fontSize: 13,

    textAlign: 'center',
  },

  callControls: {
    marginBottom: 30,

    flexDirection: 'row',
    justifyContent: 'center',

    gap: 18,
  },

  callControl: {
    alignItems: 'center',

    gap: 5,
  },

  callCircle: {
    width: 58,
    height: 58,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.pill,

    backgroundColor: colors.text,
  },

  callIcon: {
    fontSize: 19,
  },

  callLabel: {
    color: colors.text,

    fontFamily: fonts.bodyMedium,
    fontSize: 9,
  },

  endCall: {
    width: 62,
    height: 62,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.pill,

    backgroundColor: '#b92727',

    shadowColor: '#640000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 4,
  },

  endCallIcon: {
    color: colors.white,

    fontSize: 27,

    transform: [
      {
        rotate: '135deg',
      },
    ],
  },

  modalOverlay: {
    flex: 1,

    padding: 20,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor:
      'rgba(0,0,0,0.45)',
  },

  permissionModal: {
    position: 'relative',

    width: '100%',
    maxWidth: 290,

    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 22,

    alignItems: 'center',

    borderRadius: 32,

    backgroundColor: colors.blue,
  },

  successModal: {
    width: '100%',
    maxWidth: 290,

    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 22,

    alignItems: 'center',

    borderRadius: 32,

    backgroundColor: colors.blue,
  },

  modalClose: {
    position: 'absolute',

    top: 8,
    right: 14,

    zIndex: 5,
  },

  modalCloseText: {
    color: colors.white,

    fontSize: 28,
  },

  modalTitle: {
    marginBottom: 14,

    color: colors.white,

    fontFamily: fonts.displayBold,
    fontSize: 23,

    textAlign: 'center',
  },

  modalInner: {
    width: '100%',

    minHeight: 118,

    padding: 16,

    alignItems: 'center',
    justifyContent: 'center',

    gap: 8,

    borderRadius: 20,

    backgroundColor: colors.white,
  },

  modalBadge: {
    color: colors.orange,

    fontFamily: fonts.displayExtraBold,
    fontSize: 20,
  },

  successIcon: {
    color: colors.primary,

    fontFamily: fonts.displayExtraBold,
    fontSize: 30,
  },

  modalInnerText: {
    color: colors.text,

    fontFamily: fonts.body,
    fontSize: 12,

    lineHeight: 18,
    textAlign: 'center',
  },

  modalAction: {
    width: '100%',
    minHeight: 44,

    marginTop: 14,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.pill,

    backgroundColor: colors.white,
  },

  modalActionText: {
    color: colors.textDark,

    fontFamily: fonts.displayBold,
    fontSize: 15,
  },

  rejectText: {
    marginTop: 10,

    color: colors.white,

    fontFamily: fonts.bodyMedium,
    fontSize: 12,

    textDecorationLine: 'underline',
  },

  pressed: {
    opacity: 0.8,

    transform: [
      {
        scale: 0.97,
      },
    ],
  },
})

export default PublicPetProfileScreen
