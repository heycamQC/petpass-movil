
import { useEffect, useRef, useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import Svg, { Path, Rect, Circle } from 'react-native-svg'
import { Image } from 'expo-image'

import Button from '../components/Button'
import FormField from '../components/FormField'
import Message from '../components/Message'
import PetAgeField from '../components/PetAgeField'
import ScreenContainer from '../components/ScreenContainer'
import SelectField from '../components/SelectField'

import { API_URL } from '../config'
import useApi from '../hooks/useApi'
import { sendPetRequest } from '../utils/petApi'
import { getPetPhotoSource } from '../utils/petPhoto'
import {chooseCompressedPetPhoto} from '../utils/nativePhoto'

import {
  colors,
  fonts,
  radius,
  shadows,
  spacing,
} from '../theme'

const SPECIES_OPTIONS = [
  { label: 'Perro', value: 'Perro' },
  { label: 'Gato', value: 'Gato' },
]

const EMPTY_FORM = {
  name: '',
  species: '',
  breed: '',
  age: '',
}

function EditPetScreen({ navigation, route }) {
  const petId = Number(route.params?.id)
  const validId =
    Number.isInteger(petId) && petId > 0

  const url = validId
    ? `${API_URL}/api/mascotas/${petId}`
    : null

  const {
    data: pet,
    loading,
    error,
  } = useApi(url)

  const [formData, setFormData] = useState(EMPTY_FORM)
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const [photoChange,setPhotoChange]=useState(undefined)
  const [choosing,setChoosing]=useState(false)
  const actionLock = useRef(false)
  async function choose(source) {
    if (actionLock.current) return
    actionLock.current = true
    setChoosing(true)
    setSaveError('')
    try {
      const value = await chooseCompressedPetPhoto(source)
      if (value) setPhotoChange(value.photoData)
    } catch (err) { setSaveError(err.message) }
    finally { actionLock.current = false; setChoosing(false) }
  }

  function showPhotoOptions() {
    if (actionLock.current || choosing || saving) return
    Alert.alert('Fotografía de la mascota', 'Elige cómo cambiar la imagen.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Galería', onPress: () => choose('gallery') },
      { text: 'Cámara', onPress: () => choose('camera') },
    ], { cancelable: true })
  }

  // Cargar los datos reales de la mascota.
  useEffect(() => {
    if (!pet) return

    setFormData({
      name: pet.name || '',
      species: pet.species || '',
      breed: pet.breed || '',
      age: String(pet.age ?? ''),
    })

    setSaveError('')
  }, [pet])

  function changeField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }))

    setSaveError('')
  }

  async function handleSave() {
    if (actionLock.current || saving || choosing || !pet) return

    const name = formData.name.trim()
    const species = formData.species

    if (!name || !species) {
      setSaveError(
        'El nombre y la especie son obligatorios.'
      )
      return
    }

    if (!['Perro', 'Gato'].includes(species)) {
      setSaveError(
        'Selecciona una especie válida.'
      )
      return
    }

    actionLock.current = true
    setSaving(true)
    setSaveError('')

    try {
      // Conservamos el PUT original.
      // Si photoChange es undefined, la imagen existente se mantiene.
      await sendPetRequest(
        `/api/mascotas/${petId}`,
        'PUT',
        {
          name,
          species,
          breed: formData.breed.trim(),
          age: formData.age.trim(),
          ...(photoChange===undefined?{}:{photo:photoChange}),
        }
      )

      navigation.goBack()
    } catch (err) {
      setSaveError(
        err.message ||
        'No se pudieron guardar los cambios.'
      )
    } finally {
      actionLock.current = false
      setSaving(false)
    }
  }

  if (!validId) {
    return (
      <ScreenContainer>
        <Message
          error="No se recibió un ID válido de mascota."
        />

        <Button
          variant="secondary"
          onPress={() => navigation.goBack()}
        >
          Volver
        </Button>
      </ScreenContainer>
    )
  }

  if (loading || error || !pet) {
    return (
      <ScreenContainer>
        <Message
          loading={loading}
          error={
            error ||
            (!loading
              ? 'No se encontró la mascota.'
              : '')
          }
        />

        {!loading && (
          <Button
            variant="secondary"
            onPress={() => navigation.goBack()}
          >
            Volver a mascotas
          </Button>
        )}
      </ScreenContainer>
    )
  }

  const photo = getPetPhotoSource(photoChange===undefined?pet.photo:photoChange)

  return (
    <ScreenContainer>
      <View style={styles.heading}>
        <Text style={styles.title}>
          Editar mascota
        </Text>

        <Text style={styles.subtitle}>
          Actualiza la información principal de {pet.name}.
        </Text>
      </View>

      <View style={styles.panel}>
        {/* Fotografía actual: se conserva */}
        <Pressable style={styles.avatarAction} accessibilityRole="button" accessibilityLabel="Cambiar fotografía" disabled={choosing || saving} onPress={showPhotoOptions}>
        <View style={styles.avatar}>
          {photo ? (
            <Image
              source={photo}
              contentFit="cover"
              style={styles.photo}
            />
          ) : (
            <Text style={styles.fallback}>
              {pet.species === 'Gato' ? '🐱' : '🐶'}
            </Text>
          )}
        </View>

          <View style={styles.cameraBadge}>
            <Svg width={20} height={20} viewBox="0 0 24 24" stroke="#fff" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"><Path d="M8 5l2-2h4l2 2"/><Rect x={3} y={5} width={18} height={15} rx={3}/><Circle cx={12} cy={12} r={4}/></Svg>
          </View>
        </Pressable>
        <View style={styles.photoActions}>
          <Pressable accessibilityRole="button" disabled={choosing || saving} onPress={showPhotoOptions} style={styles.changePhoto}>
            <Text style={styles.changePhotoText}>{choosing ? 'Cargando…' : photo ? 'Cambiar foto' : 'Añadir foto'}</Text>
          </Pressable>
          {!!photo && <Pressable accessibilityRole="button" accessibilityLabel="Quitar fotografía" disabled={choosing || saving} onPress={()=>{ if (!actionLock.current) {setPhotoChange(null);setSaveError('')} }} style={styles.removePhoto}><Text style={styles.removePhotoText}>Quitar</Text></Pressable>}
        </View>
        <Text style={styles.photoHint}>Los cambios se aplican al guardar.</Text>
        <View style={styles.form}>
          <FormField
            label="Nombre *"
            value={formData.name}
            onChangeText={(value) =>
              changeField('name', value)
            }
            placeholder="Nombre de tu mascota"
          />

          <SelectField
            label="Especie *"
            value={formData.species}
            options={SPECIES_OPTIONS}
            onChange={(value) =>
              changeField('species', value)
            }
          />

          <FormField
            label="Raza"
            value={formData.breed}
            onChangeText={(value) =>
              changeField('breed', value)
            }
            placeholder="Ej. Pug o mestizo"
          />

          {/* NUEVO: mismo selector que en registro */}
          <PetAgeField
            value={formData.age}
            disabled={saving||choosing}
            onChange={(value) =>
              changeField('age', value)
            }
          />

          {!!saveError && (
            <Text style={styles.error}>
              {saveError}
            </Text>
          )}

          <Button
            disabled={saving||choosing}
            onPress={handleSave}
          >
            {saving
              ? 'Guardando...'
              : 'Guardar cambios'}
          </Button>

          <Button
            variant="secondary"
            disabled={saving||choosing}
            onPress={() => navigation.goBack()}
          >
            Cancelar
          </Button>
        </View>
      </View>
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  heading: {
    marginBottom: 22,
  },

  title: {
    color: colors.text,
    fontFamily: fonts.displayBold,
    fontSize: 28,
    lineHeight: 34,
  },

  subtitle: {
    marginTop: 6,
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },

  panel: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.soft,
  },

  avatarAction: { alignSelf: 'center', marginBottom: 10 },
  cameraBadge: { position: 'absolute', right: -2, bottom: -2, width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: colors.white, backgroundColor: colors.primaryDark, alignItems: 'center', justifyContent: 'center' },
  photoActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8 },
  changePhoto: { minHeight: 44, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.blueDark, justifyContent: 'center' },
  changePhotoText: { color: '#456183', fontFamily: fonts.bodySemiBold, fontSize: 12 },
  removePhoto: { minHeight: 44, paddingHorizontal: 12, justifyContent: 'center' },
  removePhotoText: { color: '#963F20', fontFamily: fonts.bodySemiBold, fontSize: 12 },
  photoHint: { color: colors.muted, fontFamily: fonts.body, fontSize: 11, textAlign: 'center', marginTop: 6, marginBottom: 18 },
  avatar: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    overflow: 'hidden',
    backgroundColor: colors.blue,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  fallback: {
    fontSize: 48,
  },

  form: {
    gap: spacing.md,
  },

  error: {
    padding: 12,
    borderRadius: radius.sm,
    backgroundColor: colors.dangerBg,
    color: colors.danger,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
})

export default EditPetScreen
