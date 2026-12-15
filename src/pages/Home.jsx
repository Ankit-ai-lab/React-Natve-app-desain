import { useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import Banners from '../components/Banners'
import OrderItem from '../components/OrderItem'
import { bestSellers, foods, initialOrders } from '../data'
import { colors, radius } from '../theme'

export default function Home({ navigation }) {
  const [orders, setOrders] = useState(initialOrders)
  const [query, setQuery] = useState('')

  const cancel = (id) => setOrders((list) => list.filter((o) => o.id !== id))
  const visibleOrders = orders.filter((o) => foods[o.id].name.toLowerCase().includes(query.toLowerCase()))

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.location}>
        <Text style={styles.muted}>Current Locations</Text>
        <Text style={styles.bold}>Model Town, New Delhi</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
          />
          <View style={[styles.iconBtn, { backgroundColor: '#FF7D5C' }]}>
            <Ionicons name="call" size={22} color={colors.white} />
          </View>
          <View style={[styles.iconBtn, { backgroundColor: '#4A9FE0' }]}>
            <Ionicons name="wallet" size={22} color={colors.white} />
          </View>
        </View>

        <Text style={styles.heading}>Best Seller</Text>
        <View style={styles.thumbs}>
          {bestSellers.map((id) => (
            <Pressable key={id} style={styles.thumb} onPress={() => navigation.navigate('ProductDetail', { id })}>
              <Image source={foods[id].image} style={styles.thumbImage} />
              <Text style={styles.tag}>${foods[id].price.toFixed(2)}</Text>
            </Pressable>
          ))}
        </View>

        <Banners />

        <Text style={styles.heading}>Popular Items</Text>
        {visibleOrders.map((order) => (
          <OrderItem key={order.id} {...order} onCancel={() => cancel(order.id)} />
        ))}
        {visibleOrders.length === 0 && <Text style={styles.muted}>No orders found.</Text>}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  location: { padding: 20, paddingBottom: 10, gap: 2, borderBottomWidth: 1, borderColor: colors.line },
  muted: { fontSize: 12, color: colors.muted },
  bold: { fontSize: 13, fontWeight: '700', color: colors.text },
  content: { padding: 20, gap: 14 },
  searchRow: { flexDirection: 'row', gap: 12 },
  search: { flex: 1, height: 48, paddingHorizontal: 16, borderRadius: radius, backgroundColor: colors.field, color: colors.text },
  iconBtn: { width: 48, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 18, fontWeight: '700', color: colors.text },
  thumbs: { flexDirection: 'row', gap: 8 },
  thumb: { flex: 1, height: 92, borderRadius: 12, overflow: 'hidden' },
  thumbImage: { width: '100%', height: '100%' },
  tag: {
    position: 'absolute', right: 0, bottom: 4, paddingVertical: 2, paddingHorizontal: 5,
    backgroundColor: colors.orange, color: colors.white, fontSize: 9, fontWeight: '700',
    borderTopLeftRadius: 6, borderBottomLeftRadius: 6, overflow: 'hidden',
  },
})
