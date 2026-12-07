import { useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import Svg, { Path, Circle } from 'react-native-svg'
import { colors, fonts, radius } from '../theme'
import { COUNTRY_OPTIONS, changePhoneCode, changePhoneNumber } from '../utils/authForms'

export function AuthNotice({ children, type = 'error' }) {
  if (!children) return null
  return <View style={[styles.notice, type === 'success' ? styles.success : type === 'info' ? styles.info : styles.danger]}>
    <Text accessibilityRole={type === 'error' ? 'alert' : undefined} accessibilityLiveRegion="polite" style={styles.noticeText}>{children}</Text>
  </View>
}
export function AuthField({ label, value, onChangeText, error, hint, password = false, readOnly = false, disabled = false, keyboardType = 'default', placeholder, dark = false, autoComplete, maxLength }) {
  const [visible, setVisible] = useState(false)
  return <View style={styles.group}>
    <Text style={[styles.label, dark && styles.lightLabel]}>{label}</Text>
    <View style={[styles.control, error && styles.invalid, readOnly && styles.readOnly]}>
      <TextInput accessibilityLabel={label} style={styles.input} value={value} onChangeText={onChangeText} editable={!readOnly && !disabled} placeholder={placeholder} placeholderTextColor={colors.placeholder} keyboardType={keyboardType} secureTextEntry={password && !visible} autoCapitalize={password || keyboardType === 'email-address' || keyboardType === 'phone-pad' ? 'none' : 'sentences'} autoCorrect={!password && keyboardType === 'default'} autoComplete={autoComplete} maxLength={maxLength} />
      {password && <Pressable accessibilityRole="button" accessibilityLabel={`${visible ? 'Ocultar' : 'Mostrar'} ${label.toLowerCase()}`} onPress={() => setVisible(v => !v)} disabled={disabled} style={styles.eye}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.textDark} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><Circle cx="12" cy="12" r="3"/>{visible && <Path d="m3 3 18 18"/>}
        </Svg>
      </Pressable>}
      {readOnly && <Text style={styles.lock}>🔒</Text>}
    </View>
    {!!error && <AuthNotice>{error}</AuthNotice>}
    {!!hint && <Text style={[styles.hint, dark && styles.lightLabel]}>{hint}</Text>}
  </View>
}
export function AuthSelect({ label, value, options, onChange, disabled = false, compact = false, error }) {
  const [open, setOpen] = useState(false)
  const option = options.find(o => o.value === value)
  return <View style={compact ? styles.compact : styles.group}>
    {!compact && <Text style={styles.label}>{label}</Text>}
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${option?.label || 'Seleccionar'}`} disabled={disabled} onPress={() => setOpen(true)} style={[styles.select, error && styles.invalid]}>
      <Text style={styles.selectText}>{compact ? (value === 'other' ? 'Otro' : '+' + value) : (option?.label || 'Seleccionar')}</Text><Text style={styles.selectText}>▾</Text>
    </Pressable>
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
      <View style={styles.overlay}><View style={styles.modal}>
        <Text style={styles.label}>{label}</Text>
        <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: 320 }}>
          {options.map(o => <Pressable key={o.value} accessibilityRole="button" accessibilityState={{ selected: value === o.value }} onPress={() => { onChange(o.value); setOpen(false) }} style={[styles.option, value === o.value && styles.selected]}><Text style={styles.selectText}>{o.label}</Text></Pressable>)}
        </ScrollView>
        <Pressable accessibilityRole="button" onPress={() => setOpen(false)} style={styles.option}><Text style={styles.selectText}>Cancelar</Text></Pressable>
      </View></View>
    </Modal>
  </View>
}
export function PhoneField({ label, value, onChange, error, disabled = false, optional = false }) {
  return <View style={styles.group}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.phoneRow}>
      <AuthSelect compact label="Código de país" value={value.code} options={COUNTRY_OPTIONS} disabled={disabled} onChange={code => onChange(changePhoneCode(value, code))}/>
      <View style={[styles.control, styles.phoneInput, error && styles.invalid]}><TextInput accessibilityLabel={label} style={styles.input} value={value.number} onChangeText={v => onChange(changePhoneNumber(value, v))} editable={!disabled} keyboardType="phone-pad" autoComplete="tel" placeholder={value.code === 'other' ? '+…' : '70012345'} placeholderTextColor={colors.placeholder}/></View>
    </View>
    {!!error && <AuthNotice>{error}</AuthNotice>}
    <Text style={styles.hint}>{value.code === 'other' ? 'Escribe el número completo con + y código de país.' : 'Escribe tu número sin repetir el código de país.'}{optional ? ' Puedes dejarlo vacío.' : ''}</Text>
  </View>
}
const styles = StyleSheet.create({
  lock: {paddingRight:12},
  group: { width: '100%', gap: 5 }, label: { color: colors.textDark, fontFamily: fonts.bodySemiBold, fontSize: 13 }, lightLabel: { color: '#ffffff' },
  control: {
  height: 50,
  minHeight: 50,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: colors.white,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radius.pill,
},

input: {
  flex: 1,
  minWidth: 0,
  height: '100%',
  paddingHorizontal: 14,
  paddingVertical: 0,
  color: colors.textDark,
  fontFamily: fonts.bodyMedium,
  fontSize: 14,
  textAlignVertical: 'center',
},

eye: {
  width: 44,
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
},
  readOnly: { backgroundColor: '#f0eee8' }, invalid: { borderColor: '#a52f2f', borderWidth: 2 }, hint: { color: '#5e5a57', fontFamily: fonts.body, fontSize: 12, lineHeight: 18 },
  notice: { borderRadius: 12, padding: 11, borderWidth: 1 }, danger: { backgroundColor: '#fff0ef', borderColor: '#e5b2ad' }, success: { backgroundColor: '#eaf5e8', borderColor: '#b2cba9' }, info: { backgroundColor: '#eef3fa', borderColor: '#b6c9e0' }, noticeText: { color: '#3b3936', fontFamily: fonts.bodyMedium, fontSize: 13, lineHeight: 19 },
  compact: { width: 84 }, phoneRow: { flexDirection: 'row', alignItems: 'center', gap: 8 }, phoneInput: { flex: 1, minWidth: 0 }, select: { minHeight: 48, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, borderRadius: 20, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4 }, selectText: { color: colors.textDark, fontFamily: fonts.bodyMedium, fontSize: 13, flexShrink: 1 },
  overlay: { flex: 1, padding: 20, backgroundColor: 'rgba(0,0,0,.45)', alignItems: 'center', justifyContent: 'center' }, modal: { width: '100%', maxWidth: 380, backgroundColor: colors.background, borderRadius: 24, padding: 18, gap: 10 }, option: { minHeight: 46, justifyContent: 'center', padding: 12, borderRadius: 12, backgroundColor: colors.white, marginBottom: 6 }, selected: { backgroundColor: '#e5e5bd' },
})
