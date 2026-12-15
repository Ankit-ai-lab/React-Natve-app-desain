import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import Button from './Button'
import { foods, formatPrice } from '../data'
import { colors } from '../theme'

export default function OrderItem({ id, date, items, onCancel }) {
  const navigation = useNavigation()
  const { name, price, image } = foods[id]
  return (
    <View style={styles.order}>
      <Pressable onPress={() => navigation.navigate('ProductDetail', { id })}>
        <Image source={image} style={styles.image} />
      </Pressable>
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>{formatPrice(price)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.muted}>{date}</Text>
          <Text style={styles.muted}>{items} {items === 1 ? 'item' : 'items'}</Text>
        </View>
        <View style={styles.row}>
          <Button variant="solid" title="Cancel Order" onPress={onCancel} />
          <Button variant="soft" title="Track Driver" />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  order: { flexDirection: 'row', gap: 14, paddingBottom: 14, borderBottomWidth: 1, borderColor: colors.line },
  image: { width: 72, height: 108, borderRadius: 12 },
  body: { flex: 1, justifyContent: 'space-between' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  price: { fontSize: 17, fontWeight: '700', color: colors.orange },
  muted: { fontSize: 12, color: colors.muted },
})
