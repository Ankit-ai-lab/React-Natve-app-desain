import { useEffect, useRef, useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { banners, foods } from '../data'
import { colors } from '../theme'

const SLIDE_MS = 3500
const PAGE_PADDING = 20

export default function Banners() {
  const navigation = useNavigation()
  const { width: screenWidth } = useWindowDimensions()
  const width = screenWidth - PAGE_PADDING * 2
  const scroller = useRef(null)
  const [active, setActive] = useState(0)

  const goTo = (i) => {
    scroller.current?.scrollTo({ x: i * width, animated: true })
    setActive(i)
  }

  useEffect(() => {
    const timer = setInterval(() => goTo((active + 1) % banners.length), SLIDE_MS)
    return () => clearInterval(timer)
  }, [active, width])

  return (
    <View>
      <ScrollView
        ref={scroller}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.window}
        onMomentumScrollEnd={(e) => setActive(Math.round(e.nativeEvent.contentOffset.x / width))}
      >
        {banners.map(({ id, text, offer }) => (
          <Pressable key={id} style={[styles.banner, { width }]} onPress={() => navigation.navigate('ProductDetail', { id })}>
            <View style={styles.copy}>
              <Text style={styles.text}>{text}</Text>
              <Text style={styles.offer}>{offer}</Text>
            </View>
            <Image source={foods[id].image} style={styles.image} />
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {banners.map(({ id }, i) => (
          <Pressable key={id} onPress={() => goTo(i)} hitSlop={6} style={[styles.dot, i === active && styles.dotOn]} />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  window: { borderRadius: 16 },
  banner: { flexDirection: 'row', height: 128, backgroundColor: colors.orange },
  copy: { flex: 1, justifyContent: 'center', paddingHorizontal: 14, gap: 4 },
  text: { color: colors.white, fontSize: 12 },
  offer: { color: colors.white, fontSize: 26, fontWeight: '800' },
  image: { flex: 1, height: '100%' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 4, marginTop: 8 },
  dot: { width: 18, height: 3, borderRadius: 2, backgroundColor: '#F3E9B5' },
  dotOn: { backgroundColor: colors.orange },
})
