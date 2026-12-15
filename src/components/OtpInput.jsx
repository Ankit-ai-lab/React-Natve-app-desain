import { useRef } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'
import { colors } from '../theme'

const LENGTH = 6

// Six single-digit boxes. `value` is the full code string, e.g. "123".
export default function OtpInput({ value, onChange }) {
  const boxes = useRef([])
  const digits = Array.from({ length: LENGTH }, (_, i) => value[i] ?? '')

  const focus = (i) => boxes.current[Math.min(Math.max(i, 0), LENGTH - 1)]?.focus()

  // Typing one digit fills a box; pasting several digits fills the boxes after it.
  const handleChange = (i, text) => {
    const typed = text.replace(/\D/g, '')
    if (!typed) return
    const next = (value.slice(0, i) + typed).slice(0, LENGTH)
    onChange(next)
    focus(i + typed.length)
  }

  const handleKeyPress = (i, key) => {
    if (key !== 'Backspace') return
    if (digits[i]) onChange(value.slice(0, i) + value.slice(i + 1))
    else focus(i - 1)
  }

  return (
    <View style={styles.row}>
      {digits.map((digit, i) => (
        <View key={i} style={styles.slot}>
          <TextInput
            ref={(el) => (boxes.current[i] = el)}
            style={styles.box}
            value={digit}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            maxLength={LENGTH}
            selectTextOnFocus
            autoFocus={i === 0}
            onChangeText={(text) => handleChange(i, text)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(i, nativeEvent.key)}
          />
          {i === 2 && <Text style={styles.dash}>-</Text>}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginTop: 30 },
  slot: { flexDirection: 'row', alignItems: 'center' },
  box: {
    width: 38, height: 46, marginRight: 8, textAlign: 'center', fontSize: 20,
    color: colors.text, borderWidth: 1, borderColor: colors.line, borderRadius: 4,
  },
  dash: { marginRight: 8, color: colors.muted },
})
