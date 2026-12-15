import { useState } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import Screen from '../components/Screen'
import { colors } from '../theme'

const PHONE_LENGTH = 10

export default function SignUp({ navigation }) {
  const [phone, setPhone] = useState('')

  return (
    <Screen>
      <BackButton />
      <Text style={styles.title}>Sign Up to Fastor</Text>
      <Text style={styles.muted}>Let us know your mobile number and we will send you an OTP for verification.</Text>

      <View style={styles.phone}>
        <Text style={styles.code}>+91</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          placeholder="00000 00000"
          placeholderTextColor={colors.muted}
          value={phone}
          maxLength={PHONE_LENGTH}
          onChangeText={(text) => setPhone(text.replace(/\D/g, ''))}
          autoFocus
        />
      </View>

      <View style={styles.bottom}>
        <Button
          title="Get OTP"
          disabled={phone.length !== PHONE_LENGTH}
          onPress={() => navigation.navigate('Otp', { phone })}
        />
        <Text style={styles.terms}>
          By clicking, I accept the <Text style={styles.bold}>Terms & Conditions</Text> and{' '}
          <Text style={styles.bold}>Privacy Policy</Text>
        </Text>
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted },
  phone: {
    flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 30, padding: 14,
    backgroundColor: colors.field, borderWidth: 1, borderColor: colors.line, borderRadius: 8,
  },
  code: { fontWeight: '700', color: colors.text },
  input: { flex: 1, fontSize: 16, color: colors.text },
  bottom: { marginTop: 'auto', gap: 14 },
  terms: { textAlign: 'center', fontSize: 10, color: colors.muted },
  bold: { fontWeight: '700', color: colors.text },
})
