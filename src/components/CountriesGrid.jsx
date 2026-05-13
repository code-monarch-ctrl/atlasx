import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiGlobalLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'
import CountryCard from './CountryCard'
import SkeletonCard from './SkeletonCard'

const PAGE_SIZE = 24

export default function CountriesGrid({ countries, loading, error, onCountryClick }) {
  const { isDark } = useTheme()
  const [page, setPage] = useState(1)

  const visible = useMemo(() => countries.slice(0, page * PAGE_SIZE), [countries, page])
  const hasMore = visible.length < countries.length

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center py-32 px-4 text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
        <div className="text-5xl mb-4">⚠️</div>
        <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Connection Error
        </h3>
        <p className="text-sm max-w-sm">
          Failed to load country data. Check your internet connection and try refreshing.
        </p>
        <p className={`text-xs font-mono mt-2 ${isDark ? 'text-red-400/60' : 'text-red-500/60'}`}>{error}</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!loading && countries.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-32 px-4 text-center"
      >
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
          isDark ? 'bg-[#141B22] border border-[#1E2A35]' : 'bg-white border border-gray-200'
        }`}>
          <RiGlobalLine className={`text-2xl ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
        </div>
        <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          No Countries Found
        </h3>
        <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Try adjusting your search or filter criteria.
        </p>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((country, i) => (
            <CountryCard
              key={country.cca3}
              country={country}
              onClick={onCountryClick}
              index={i}
            />
          ))}
        </AnimatePresence>
      </div>

      {hasMore && (
        <div className="mt-12 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setPage(p => p + 1)}
            className={`px-8 py-3 rounded-xl border font-display font-semibold text-sm tracking-wide transition-all duration-200 ${
              isDark
                ? 'bg-[#141B22] border-[#1E2A35] text-white hover:border-cyan-400/30 hover:bg-cyan-400/5'
                : 'bg-white border-gray-200 text-gray-800 hover:border-cyan-500/30 hover:bg-cyan-50'
            }`}
          >
            Load More — {countries.length - visible.length} remaining
          </motion.button>
        </div>
      )}
    </div>
  )
}
