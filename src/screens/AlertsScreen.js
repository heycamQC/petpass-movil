
import { useCallback, useRef, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import {
  Alert,
  Share,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import Svg, { Path } from 'react-native-svg'
import AlertCard from '../components/AlertCard'
import Button from '../components/Button'
import FormField from '../components/FormField'
import Message from '../components/Message'
import ScreenContainer from '../components/ScreenContainer'
import SelectField from '../components/SelectField'
import { API_URL } from '../config'
import useApi from '../hooks/useApi'
import { sendAlertRequest } from '../utils/alertApi'
import {contactPhone,openPhoneDialer,openWhatsApp} from '../utils/nativeContact'
import { getPetPhotoSource } from '../utils/petPhoto'
import { colors, fonts, radius, shadows } from '../theme'

// Tipos que utiliza el backend de PetPass.
const FILTERS = [
  'Todos',
  'Perdidos',
  'En Adopción',
  'Emergencias',
]

const FILTER_TO_TYPE = {
  Perdidos: 'lost',
  'En Adopción': 'adoption',
  Emergencias: 'emergency',
}

const ZONAS = [
  { value: '', label: 'Todas las zonas' },
  { value: 'sopocachi', label: 'Sopocachi' },
  { value: 'miraflores', label: 'Miraflores' },
  { value: 'zona-sur', label: 'Zona Sur' },
  { value: 'el-alto', label: 'El Alto' },
  { value: 'centro', label: 'Centro' },
]

const REPORT_ZONES = ZONAS.filter(
  (zone) => zone.value !== ''
)

const EMPTY_FORM = {
  petId: '',
  petName: '',
  zone: '',
  description: '',
  contact: '',
}

function formatAlertDate(date) {
  if (typeof date !== 'string') return ''

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)

  return match
    ? `${match[3]}/${match[2]}/${match[1]}`
    : date
}

// Filtro reutilizado también dentro del formulario.
function FilterChip({ label, active, onPress }) {
  const accents = {
    Todos: colors.text,
    Perdidos: colors.orange,
    'En Adopción': colors.primaryDark,
    Emergencias: colors.blueDark,
  }

  const accent = accents[label] || colors.text

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={`Filtrar: ${label}`}
      style={({ pressed }) => [
        styles.filterChip,
        { borderColor: accent },
        active && { backgroundColor: accent },
        pressed && styles.pressed,
      ]}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.filterChipText,
          {
            color: active
              ? colors.white
              : accent,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  )
}

const ACTION_PATHS = {
  edit: 'M4 20l4-1 12-12-4-4L4 15zM13 6l4 4',
  delete: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  share: 'M12 15V3m-4 4 4-4 4 4M5 11v9h14v-9',
  call: 'M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 4 2v4c0 1-1 2-3 2C10 21 3 14 3 6c0-2 1-3 3-3Z',
  chat: 'M20 11a8 8 0 0 1-8 8H5l2-4a8 8 0 1 1 13-4Z M9 11h6',
}
function AlertAction({label, icon, onPress, disabled, danger}) {
  const ink = danger ? '#963F20' : '#456183'
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={({pressed})=>[styles.compactAction, disabled && styles.actionsDisabled, pressed && styles.pressed]}>
    <Svg width={17} height={17} viewBox="0 0 24 24" stroke={ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none"><Path d={ACTION_PATHS[icon]}/></Svg>
    <Text style={[styles.compactActionText,{color:ink}]}>{label}</Text>
  </Pressable>
}

function AlertsScreen() {
  const [mine,setMine]=useState(false)
  const [editing,setEditing]=useState(null)
  const [activeFilter, setActiveFilter] =
    useState('Todos')

  const [selectedZone, setSelectedZone] =
    useState('')

  const [isModalOpen, setIsModalOpen] =
    useState(false)

  const [reportType, setReportType] =
    useState('Perdidos')

  const [formData, setFormData] =
    useState(EMPTY_FORM)

  const [formError, setFormError] =
    useState('')

  const [actionError, setActionError] =
    useState('')

  const [feedback, setFeedback] =
    useState('')

  const [saving, setSaving] =
    useState(false)

  const [updatingId, setUpdatingId] =
    useState(null)

  const savingLock = useRef(false)
  const statusLock = useRef(false)
  const firstFocus = useRef(true)

  // Se conserva el filtrado original de la API.
  const query = []
  if(mine)query.push('mine=1')
  const type = FILTER_TO_TYPE[activeFilter]

  if (type) {
    query.push(
      `type=${encodeURIComponent(type)}`
    )
  }

  if (selectedZone) {
    query.push(
      `zone=${encodeURIComponent(selectedZone)}`
    )
  }

  const alertsURL =
    `${API_URL}/api/alertas${
      query.length
        ? `?${query.join('&')}`
        : ''
    }`

  const {
    data,
    loading,
    error,
    refetch,
  } = useApi(alertsURL)

  const {
    data: petsData,
    loading: petsLoading,
    error: petsError,
    refetch: refetchPets,
  } = useApi(`${API_URL}/api/mascotas`)

  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false
      } else {
        refetch()
        refetchPets()
      }
    }, [refetch, refetchPets])
  )

  const validAlerts = Array.isArray(data)

  const alerts = validAlerts
    ? [...data].sort(
        (a, b) => Number(b.id) - Number(a.id)
      )
    : []

  const pets = Array.isArray(petsData)
    ? petsData
    : []

  const petOptions = pets.map((pet) => ({
    value: String(pet.id),
    label: pet.name,
  }))

  function setField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
      ...(field === 'petName'
        ? { petId: '' }
        : {}),
    }))

    setFormError('')
  }

  function selectPet(value) {
    const selectedPet = pets.find(
      (pet) => String(pet.id) === value
    )

    setFormData((current) => ({
      ...current,
      petId: value,
      petName:
        selectedPet?.name ||
        (value === ''
          ? ''
          : current.petName),
    }))

    setFormError('')
  }

  function openModal() {
    if(savingLock.current||statusLock.current)return
    setEditing(null)
    setFormData(EMPTY_FORM)
    setReportType('Perdidos')
    setFeedback('')
    setActionError('')
    setFormError('')
    refetchPets()
    setIsModalOpen(true)
  }

  function closeModal() {
    if (savingLock.current) return

    setIsModalOpen(false)
    setEditing(null)
    setReportType('Perdidos')
    setFormData(EMPTY_FORM)
    setFormError('')
  }

  function changeReportType(nextType) {
    if (saving || editing!==null) return

    setReportType(nextType)
    setFormData((current) => ({
      ...current,
      petId: '',
    }))
    setFormError('')
  }

  async function publish() {
    if (savingLock.current || statusLock.current) return

    const nextType = FILTER_TO_TYPE[reportType]

    if (
      !nextType ||
      !formData.zone ||
      !formData.description.trim()
    ) {
      setFormError(
        'Selecciona una zona y escribe una descripción.'
      )
      return
    }

    const chosenPet =
      nextType === 'lost'
        ? pets.find(
            (pet) =>
              String(pet.id) === formData.petId
          )
        : null

    savingLock.current = true
    setSaving(true)
    setFormError('')

    try {
      await sendAlertRequest(
        editing?`/api/alertas/${editing}`:'/api/alertas',
        editing?'PUT':'POST',
        {
          ...(editing===null?{type:nextType,petId:chosenPet?chosenPet.id:null}:{}),
          zone: formData.zone,
          description:
            formData.description.trim(),
          contact:
            formData.contact.trim(),
          petName:
            nextType === 'emergency'
              ? ''
              : (
                  chosenPet?.name ||
                  formData.petName.trim()
                ),
        }
      )

      setIsModalOpen(false)
      setEditing(null)
      setReportType('Perdidos')
      setFormData(EMPTY_FORM)
      setActiveFilter('Todos')
      setSelectedZone('')
      refetch()
      setFeedback(
        editing?'La alerta se actualizó correctamente.':'La alerta se publicó correctamente.'
      )
    } catch (err) {
      setFormError(
        err.message ||
          'No se pudo publicar la alerta.'
      )
    } finally {
      setSaving(false)
      savingLock.current = false
    }
  }

  async function changeStatus(alert) {
    if (!alert.canEdit || statusLock.current || savingLock.current) return

    statusLock.current = true
    setUpdatingId(alert.id)
    setActionError('')
    setFeedback('')

    const nextStatus =
      alert.status === 'active'
        ? 'resolved'
        : 'active'

    try {
      await sendAlertRequest(
        `/api/alertas/${alert.id}`,
        'PUT',
        { status: nextStatus }
      )

      refetch()

      setFeedback(
        nextStatus === 'resolved'
          ? 'La alerta se marcó como resuelta.'
          : 'La alerta se reactivó correctamente.'
      )
    } catch (err) {
      setActionError(
        err.message ||
          'No se pudo actualizar la alerta.'
      )
    } finally {
      setUpdatingId(null)
      statusLock.current = false
    }
  }

  function editAlert(alert){if(!alert.canEdit||statusLock.current||savingLock.current)return;setEditing(alert.id);setReportType(Object.keys(FILTER_TO_TYPE).find(k=>FILTER_TO_TYPE[k]===alert.type)||'Perdidos');setFormData({petId:String(alert.petId??''),petName:alert.petName||'',zone:alert.zone,description:alert.description||'',contact:alert.contact||''});setFormError('');setIsModalOpen(true)}
  async function removeAlert(alert){if(!alert.canEdit||statusLock.current||savingLock.current)return;statusLock.current=true;setUpdatingId(alert.id);setActionError('');try{await sendAlertRequest(`/api/alertas/${alert.id}`,'DELETE');refetch();setFeedback('Alerta eliminada.')}catch(err){setActionError(err.message)}finally{statusLock.current=false;setUpdatingId(null)}}
  function confirmRemove(alert){Alert.alert('Eliminar alerta','¿Eliminar esta publicación?', [{text:'Cancelar',style:'cancel'},{text:'Eliminar',style:'destructive',onPress:()=>removeAlert(alert)}])}
  async function shareAlert(alert){try{await Share.share({message:`PetPass La Paz · ${alert.petName||'Alerta'} · ${alert.location||alert.zone}\n${alert.description}${alert.contact?`\nContacto público: ${alert.contact}`:''}`})}catch(err){setActionError(err.message||'No se pudo compartir la alerta.')}}
  async function contact(alert,whatsapp){try{if(whatsapp)await openWhatsApp(alert.contact,'Hola, vi tu alerta en PetPass.');else await openPhoneDialer(alert.contact)}catch(err){setActionError(err.message)}}
  return (
    <>
      <ScreenContainer>
        <View style={styles.header}>
          <View style={styles.titleWrapper}>
            <View style={styles.highlight} />

            <Text style={styles.title}>
              Comunidad y{'\n'}alertas
            </Text>
          </View>

          <Pressable
            onPress={openModal}
            accessibilityRole="button"
            accessibilityLabel="Crear nuevo reporte"
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.addSymbol}>
              +
            </Text>
          </Pressable>
        </View>

        {/*
          FILTROS HORIZONTALES
          - Una sola fila.
          - Se deslizan con el dedo.
          - Altura fija para evitar deformaciones.
        */}
        <ScrollView
          horizontal
          style={styles.filterScroll}
          contentContainerStyle={styles.filters}
          showsHorizontalScrollIndicator={false}
          directionalLockEnabled
          nestedScrollEnabled
        >
          {FILTERS.map((filter) => (
            <FilterChip
              key={filter}
              label={filter}
              active={activeFilter === filter}
              onPress={() =>
                setActiveFilter(filter)
              }
            />
          ))}
        </ScrollView>

        <View style={styles.scopeRow}>
          {[false,true].map(value=><Pressable key={String(value)} accessibilityRole="button" accessibilityState={{selected:mine===value}} onPress={()=>setMine(value)} style={[styles.scopeOption,mine===value&&styles.scopeSelected]}><Text style={[styles.scopeText,mine===value&&styles.scopeTextSelected]}>{value?'Mis alertas':'Comunidad'}</Text></Pressable>)}
        </View>
        <View style={styles.zoneFilter}>
          <SelectField
            value={selectedZone}
            options={ZONAS}
            placeholder="Todas las zonas"
            onChange={setSelectedZone}
          />
        </View>

        {!!feedback && (
          <View style={styles.feedback}>
            <Text style={styles.feedbackText}>
              {feedback}
            </Text>
          </View>
        )}

        {!!actionError && (
          <View style={styles.errorPanel}>
            <Message error={actionError} />
          </View>
        )}

        {loading ? (
          <Message loading />
        ) : error ? (
          <View style={styles.errorPanel}>
            <Message error={error} />
            <Button
              variant="secondary"
              onPress={refetch}
            >
              Reintentar
            </Button>
          </View>
        ) : !validAlerts ? (
          <View style={styles.errorPanel}>
            <Message
              error="La API no devolvió una lista válida de alertas."
            />
            <Button
              variant="secondary"
              onPress={refetch}
            >
              Reintentar
            </Button>
          </View>
        ) : alerts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              No hay alertas
            </Text>

            <Text style={styles.emptyText}>
              No hay alertas para estos filtros.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {alerts.map((alert) => (
              <View
                key={String(alert.id)}
                style={[
                  styles.alertBlock,
                ]}
              >
                <AlertCard
                  type={alert.type}
                  petName={alert.petName}
                  photo={getPetPhotoSource(
                    alert.photo
                  )}
                  location={alert.location || ZONAS.find(z=>z.value===alert.zone)?.label || alert.zone}
                  date={formatAlertDate(
                    alert.date
                  )}
                  description={
                    alert.description
                  }
                  contact={alert.contact}
                >

                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusBadge,
                      alert.status === 'resolved'
                        ? styles.statusResolved
                        : styles.statusActive,
                    ]}
                  >
                    <Text
                      style={styles.statusText}
                    >
                      {alert.status === 'resolved'
                        ? 'Resuelta'
                        : 'Activa'}
                    </Text>
                  </View>

                  {alert.canEdit&&<Pressable
                    disabled={updatingId !== null}
                    onPress={() =>
                      changeStatus(alert)
                    }
                    style={({ pressed }) => [
                      styles.resolveButton,
                      updatingId !== null &&
                        styles.actionsDisabled,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={styles.resolveText}
                    >
                      {updatingId === alert.id
                        ? 'Guardando...'
                        : alert.status ===
                            'resolved'
                          ? 'Reactivar'
                          : 'Marcar resuelta'}
                    </Text>
                  </Pressable>}
                </View>
                <View style={styles.compactActions}>
                  {alert.canEdit && <AlertAction label="Editar" icon="edit" disabled={updatingId!==null} onPress={()=>editAlert(alert)}/>}
                  <AlertAction label="Compartir" icon="share" onPress={()=>shareAlert(alert)}/>
                  {alert.canEdit && <AlertAction label="Eliminar" icon="delete" danger disabled={updatingId!==null} onPress={()=>confirmRemove(alert)}/>}
                </View>
                {!!contactPhone(alert.contact) && <View style={styles.compactActions}><AlertAction label="Llamar" icon="call" onPress={()=>contact(alert,false)}/><AlertAction label="WhatsApp" icon="chat" onPress={()=>contact(alert,true)}/></View>}
                </AlertCard>
              </View>
            ))}
          </View>
        )}
      </ScreenContainer>

      {/* Formulario de nuevo reporte */}
      <Modal
        visible={isModalOpen}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            disabled={saving}
            onPress={closeModal}
          />

          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editing === null ? 'Nuevo Reporte' : 'Editar Reporte'}
              </Text>

              <Pressable
                disabled={saving}
                onPress={closeModal}
                style={styles.closeButton}
              >
                <Text style={styles.closeText}>
                  ×
                </Text>
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <Text style={styles.typeLabel}>
                Tipo de alerta
              </Text>

              <View style={styles.reportTypes}>
                {FILTERS
                  .filter(
                    (filter) =>
                      filter !== 'Todos'
                  )
                  .map((filter) => (
                    <FilterChip
                      key={filter}
                      label={filter}
                      active={
                        reportType === filter
                      }
                      onPress={() =>
                        changeReportType(
                          filter
                        )
                      }
                    />
                  ))}
              </View>

              <View style={styles.form}>
                {editing!==null&&<Text>Tipo: {reportType} · Mascota: {formData.petName||'Sin asociar'}. La asociación no se modifica.</Text>}
                {editing===null&&reportType === 'Perdidos' && (
                  <>
                    <SelectField
                      label="Mascota registrada (opcional)"
                      value={formData.petId}
                      options={[
                        {
                          value: '',
                          label:
                            'Sin asociar mascota',
                        },
                        ...petOptions,
                      ]}
                      placeholder="Seleccionar mascota"
                      onChange={selectPet}
                    />

                    {petsLoading ? (
                      <Text
                        style={
                          styles.helperText
                        }
                      >
                        Cargando mascotas
                        registradas...
                      </Text>
                    ) : petsError ? (
                      <Text
                        style={
                          styles.helperText
                        }
                      >
                        No se cargaron las
                        mascotas. Puedes escribir
                        un nombre sin asociar
                        un ID.
                      </Text>
                    ) : (
                      <Text
                        style={
                          styles.helperText
                        }
                      >
                        Si seleccionas una
                        mascota registrada, el
                        backend actualizará su
                        estado a perdida.
                      </Text>
                    )}
                  </>
                )}

                {(!editing||!formData.petId)&&reportType !==
                  'Emergencias' && (
                  <FormField
                    label="Nombre de la mascota"
                    value={
                      formData.petName
                    }
                    onChangeText={(text) =>
                      setField(
                        'petName',
                        text
                      )
                    }
                    placeholder="Nombre"
                  />
                )}

                <SelectField
                  label="Zona"
                  value={formData.zone}
                  options={REPORT_ZONES}
                  placeholder="Seleccionar zona"
                  onChange={(value) =>
                    setField(
                      'zone',
                      value
                    )
                  }
                />

                <FormField
                  label="Descripción detallada"
                  value={
                    formData.description
                  }
                  onChangeText={(text) =>
                    setField(
                      'description',
                      text
                    )
                  }
                  placeholder="Describe la situación"
                  multiline
                />

                <FormField
                  label="Contacto público (opcional)"
                  value={
                    formData.contact
                  }
                  onChangeText={(text) =>
                    setField(
                      'contact',
                      text
                    )
                  }
                  placeholder="+591… (visible públicamente)"
                  keyboardType="phone-pad"
                />

                <Text style={styles.helperText}>El contacto que escribas aquí será visible públicamente en esta alerta.</Text>

                {!!formError && (
                  <View
                    style={
                      styles.formMessage
                    }
                  >
                    <Message
                      error={formError}
                    />
                  </View>
                )}

                <Button
                  variant="danger"
                  disabled={saving}
                  onPress={publish}
                >
                  {saving
                    ? 'Publicando...'
                    : editing?'Guardar alerta':'Publicar alerta'}
                </Button>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  titleWrapper: {
    position: 'relative',
    paddingLeft: 10,
  },

  highlight: {
    position: 'absolute',
    left: 0,
    top: 8,
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.yellowNav,
  },

  title: {
    color: colors.textDark,
    fontFamily: fonts.displayExtraBold,
    fontSize: 30,
    lineHeight: 33,
    zIndex: 2,
  },

  addButton: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.primaryDark,
    ...shadows.card,
  },

  addSymbol: {
    marginTop: -3,
    color: colors.white,
    fontFamily: fonts.bodySemiBold,
    fontSize: 32,
  },

  // LIMITAMOS LA ALTURA DEL SCROLL HORIZONTAL.
  // Esto corrige el problema original.
  filterScroll: {
    width: '100%',
    height: 54,
    maxHeight: 54,
    flexGrow: 0,
    flexShrink: 0,
  },

  // Los cuatro botones permanecen en una sola fila.
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 2,
    paddingBottom: 4,
  },

  filterChip: {
    minHeight: 40,
    paddingHorizontal: 18,
    paddingVertical: 8,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
  },

  filterChipText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12.5,
    textAlign: 'center',
  },

  zoneFilter: {
    marginTop: 14,
    marginBottom: 22,
  },

  list: {
    gap: 18,
  },

  alertBlock: {
    gap: 9,
  },

  resolved: {
    opacity: 0.62,
  },

  scopeRow: { flexDirection: 'row', padding: 3, borderRadius: radius.pill, backgroundColor: '#EDEAE3', gap: 4 },
  scopeOption: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, paddingHorizontal: 8 },
  scopeSelected: { backgroundColor: '#DDE6F1' },
  scopeText: { color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 12 },
  scopeTextSelected: { color: '#456183', fontFamily: fonts.bodySemiBold },
  compactActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 },
  compactAction: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44, paddingHorizontal: 6, borderRadius: 10 },
  compactActionText: { fontFamily: fonts.bodySemiBold, fontSize: 11 },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },

  statusActive: {
    backgroundColor: '#E9F0DF',
  },

  statusResolved: {
    backgroundColor: '#E7E4DF',
  },

  statusText: {
    color: colors.text,
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
  },

  resolveButton: {
    paddingHorizontal: 10,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: '#DDE6F1',
  },

  resolveText: {
    color: '#456183',
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
  },

  empty: {
    paddingHorizontal: 22,
    paddingVertical: 34,
    alignItems: 'center',
    borderRadius: 28,
    backgroundColor: colors.surface,
  },

  emptyTitle: {
    color: colors.text,
    fontFamily: fonts.displayBold,
    fontSize: 18,
  },

  emptyText: {
    marginTop: 5,
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 12.5,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.42)',
  },

  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },

  modalCard: {
    width: '100%',
    maxHeight: '90%',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 32,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    backgroundColor: colors.background,
    ...shadows.card,
  },

  modalHeader: {
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  modalTitle: {
    color: colors.text,
    fontFamily: fonts.displayBold,
    fontSize: 26,
  },

  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },

  closeText: {
    color: colors.text,
    fontSize: 25,
  },

  typeLabel: {
    marginBottom: 10,
    color: colors.text,
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
  },

  reportTypes: {
    marginBottom: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  form: {
    gap: 13,
  },

  helperText: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
  },

  formMessage: {
    marginBottom: 4,
  },

  errorPanel: {
    gap: 12,
    marginBottom: 16,
  },

  feedback: {
    marginBottom: 14,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#E9F0DF',
  },

  feedbackText: {
    color: colors.textDark,
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
  },

  actionsDisabled: {
    opacity: 0.45,
  },

  pressed: {
    opacity: 0.78,
    transform: [
      { scale: 0.97 },
    ],
  },
})

export default AlertsScreen
