import { useEffect, useState } from 'react'

// Counts down from `seconds` to 0. Call `restart()` to begin again.
export default function useCountdown(seconds) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    if (left === 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  return [left, () => setLeft(seconds)]
}
