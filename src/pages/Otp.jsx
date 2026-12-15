import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import OtpInput from '../components/OtpInput'
import Screen from '../components/Screen'
import useCountdown from '../components/useCountdown'
import { colors } from '../theme'

const RESEND_SECONDS = 30

const formatPhone = (p) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`
const formatTime = (s) => `00:${String(s).padStart(2, '0')}`

export default function Otp({ navigation, route }) {
  const [code, setCode] = useState('')
  const [secondsLeft, restart] = useCountdown(RESEND_SECONDS)
  const phone = route.params?.phone ?? '1234567890'

  return (
    <Screen>
      <BackButton />
      <Text style={styles.title}>6-digit code</Text>
      <Text style={styles.muted}>
        Please enter the code we’ve sent to{'\n'}
        <Text style={styles.bold}>{formatPhone(phone)}</Text>
      </Text>

      <OtpInput value={code} onChange={setCode} />

      <View style={styles.resend}>
        <Text>I didn’t receive a code </Text>
        {secondsLeft > 0 ? (
          <Text style={styles.accent}>({formatTime(secondsLeft)})</Text>
        ) : (
          <Pressable onPress={() => { setCode(''); restart() }}>
            <Text style={styles.accent}>Resend</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.bottom}>
        <Button title="Continue" disabled={code.length < 6} onPress={() => navigation.navigate('Home')} />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted },
  bold: { fontWeight: '700', color: colors.text },
  accent: { color: colors.orange },
  resend: { flexDirection: 'row' },
  bottom: { marginTop: 'auto' },
})
