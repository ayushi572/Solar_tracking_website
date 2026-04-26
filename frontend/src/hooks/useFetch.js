import { useState, useEffect, useCallback } from 'react'

export const useFetch = (fetchFn, deps = []) => {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const execute = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const res = await fetchFn()
      setData(res.data.data ?? res.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally { setLoading(false) }
  }, deps) // eslint-disable-line

  useEffect(() => { execute() }, [execute])
  return { data, loading, error, refetch: execute }
}

export const useCountUp = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    const numericTarget = parseInt(String(target).replace(/\D/g, ''))
    if (!numericTarget) return
    const step = numericTarget / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current += step
      if (current >= numericTarget) { setCount(numericTarget); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, start])
  const suffix = String(target).replace(/[0-9]/g, '')
  return count > 0 ? `${count}${suffix}` : '0'
}
