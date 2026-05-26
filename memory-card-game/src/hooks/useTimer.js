import { useState, useRef, useCallback, useEffect } from 'react'

export default function useTimer() {
  const [seconds, setSeconds] = useState(0)
  const intervalRef = useRef(null)
  const running = useRef(false)

  const start = useCallback(() => {
    if (running.current) return
    running.current = true
    intervalRef.current = setInterval(() => {
      setSeconds(s => s + 1)
    }, 1000)
  }, [])

  const stop = useCallback(() => {
    running.current = false
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    stop()
    setSeconds(0)
  }, [stop])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const format = useCallback((s = seconds) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }, [])

  return { seconds, start, stop, reset, format }
}
