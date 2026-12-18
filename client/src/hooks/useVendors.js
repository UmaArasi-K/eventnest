import { useEffect, useState } from 'react'
import { API_URL } from '../config.js'

export function useVendors({ search = '', city = '', category = '' } = {}) {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (city) params.set('city', city)
  if (category) params.set('category', category)
  const query = params.toString()

  const [result, setResult] = useState({ query: null, total: 0, vendors: [], error: '' })

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${API_URL}/api/vendors?${query}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then(({ total, vendors }) => setResult({ query, total, vendors, error: '' }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setResult({ query, total: 0, vendors: [], error: err.message })
      })

    return () => controller.abort()
  }, [query])

  const { total, vendors, error } = result
  return { total, vendors, error, loading: result.query !== query }
}
