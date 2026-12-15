import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '../theme'

// variant: 'primary' (full-width orange) | 'solid' / 'soft' (small pills)
export default function Button({ title, onPress, disabled, variant = 'primary' }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, styles[variant], disabled && styles.disabled]}
    >
      <Text style={[styles.text, variant === 'soft' && styles.softText]}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.orange, height: 48, borderRadius: 8 },
  solid: { backgroundColor: colors.orange, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 16 },
  soft: { backgroundColor: colors.peach, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 16 },
  disabled: { opacity: 0.45 },
  text: { color: colors.white, fontSize: 15, fontWeight: '600' },
  softText: { color: colors.orange },
})
