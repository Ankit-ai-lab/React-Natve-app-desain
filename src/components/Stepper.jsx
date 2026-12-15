import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors } from '../theme'

function RoundButton({ label, onPress, disabled }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[styles.round, disabled && styles.disabled]}>
      <Text style={styles.roundText}>{label}</Text>
    </Pressable>
  )
}

export default function Stepper({ value, onChange, min = 1 }) {
  return (
    <View style={styles.row}>
      <RoundButton label="−" disabled={value <= min} onPress={() => onChange(value - 1)} />
      <Text style={styles.value}>{value}</Text>
      <RoundButton label="+" onPress={() => onChange(value + 1)} />
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  value: { fontSize: 20, color: colors.text },
  round: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.orange, alignItems: 'center', justifyContent: 'center' },
  roundText: { color: colors.white, fontSize: 16, lineHeight: 18 },
  disabled: { opacity: 0.4 },
})
