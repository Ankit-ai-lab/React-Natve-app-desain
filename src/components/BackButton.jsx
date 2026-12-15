import { Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../theme'

export default function BackButton() {
  const navigation = useNavigation()
  return (
    <Pressable accessibilityLabel="Go back" onPress={() => navigation.goBack()} hitSlop={10}>
      <Ionicons name="arrow-back" size={24} color={colors.orange} />
    </Pressable>
  )
}
