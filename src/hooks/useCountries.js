import { useState, useEffect, useMemo } from 'react'
import { fetchAllCountries } from '../services/api'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchAllCountries()
      .then(data => {
        if (!cancelled) {
          setCountries(data)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message || 'Failed to fetch countries')
          setLoading(false)
        }
      })
    return () => { cancelled = true }
  }, [])

  return { countries, loading, error }
}

export function useFilteredCountries(countries, { search, region, sort, showFavorites, favorites }) {
  return useMemo(() => {
    let filtered = [...countries]

    if (showFavorites && favorites?.length > 0) {
      filtered = filtered.filter(c => favorites.includes(c.cca3))
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim()
      filtered = filtered.filter(c => {
        const name = c.name?.common?.toLowerCase() || ''
        const capital = (c.capital?.[0] || '').toLowerCase()
        const region = (c.region || '').toLowerCase()
        return name.includes(q) || capital.includes(q) || region.includes(q)
      })
    }

    if (region && region !== 'All') {
      filtered = filtered.filter(c => c.region === region)
    }

    switch (sort) {
      case 'name-asc':
        filtered.sort((a, b) => (a.name?.common || '').localeCompare(b.name?.common || ''))
        break
      case 'name-desc':
        filtered.sort((a, b) => (b.name?.common || '').localeCompare(a.name?.common || ''))
        break
      case 'pop-desc':
        filtered.sort((a, b) => (b.population || 0) - (a.population || 0))
        break
      case 'pop-asc':
        filtered.sort((a, b) => (a.population || 0) - (b.population || 0))
        break
      case 'area-desc':
        filtered.sort((a, b) => (b.area || 0) - (a.area || 0))
        break
      default:
        filtered.sort((a, b) => (a.name?.common || '').localeCompare(b.name?.common || ''))
    }

    return filtered
  }, [countries, search, region, sort, showFavorites, favorites])
}
