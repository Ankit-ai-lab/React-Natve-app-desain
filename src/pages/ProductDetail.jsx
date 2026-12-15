import { useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import Screen from '../components/Screen'
import Stepper from '../components/Stepper'
import { foods, portions, formatPrice } from '../data'
import { colors } from '../theme'

export default function ProductDetail({ route }) {
  const food = foods[route.params?.id]
  const [quantity, setQuantity] = useState(1)
  const [portion, setPortion] = useState(0)
  const [added, setAdded] = useState(false)

  if (!food) return null

  const unitPrice = food.price + portions[portion].extra

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton />
        <Image source={food.image} style={styles.hero} />

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(unitPrice * quantity)}</Text>
          <Stepper value={quantity} onChange={setQuantity} />
        </View>

        <Text style={styles.heading}>{food.name}</Text>
        <Text style={styles.muted}>{food.description}</Text>

        <Text style={[styles.heading, styles.spaced]}>Personal portion</Text>
        {portions.map(({ label, extra }, i) => (
          <Pressable key={label} style={styles.portion} onPress={() => setPortion(i)}>
            <Text style={styles.portionText}>{label}</Text>
            <View style={styles.leader} />
            <Text style={styles.portionText}>${extra.toFixed(2)}</Text>
            <View style={styles.radio}>{portion === i && <View style={styles.radioDot} />}</View>
          </Pressable>
        ))}
      </ScrollView>

      <Button title={added ? 'Added ✓' : 'Add to cart'} onPress={() => setAdded(true)} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  hero: { width: '100%', height: 225, borderRadius: 24 },
  priceRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 8, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line,
  },
  price: { fontSize: 24, fontWeight: '700', color: colors.orange },
  heading: { fontSize: 18, fontWeight: '700', color: colors.text },
  spaced: { marginTop: 12 },
  muted: { fontSize: 13, color: colors.muted },
  portion: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  portionText: { fontSize: 12, color: colors.text },
  leader: { flex: 1, height: 1, backgroundColor: colors.line },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: colors.orange, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.orange },
})
