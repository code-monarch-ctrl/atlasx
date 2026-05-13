import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiMapPinLine, RiGroupLine, RiHeartLine, RiHeartFill, RiArrowRightLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'
import { useFavorites } from '../context/FavoritesContext'

function formatPopulation(pop) {
  if (!pop) return 'N/A'
  if (pop >= 1e9) return (pop / 1e9).toFixed(1) + 'B'
  if (pop >= 1e6) return (pop / 1e6).toFixed(1) + 'M'
  if (pop >= 1e3) return (pop / 1e3).toFixed(0) + 'K'
  return pop.toLocaleString()
}

const REGION_COLORS = {
  Africa: '#F59E0B',
  Americas: '#10B981',
  Asia: '#8B5CF6',
  Europe: '#3B82F6',
  Oceania: '#EC4899',
  Antarctic: '#6B7280',
}

export default function CountryCard({ country, onClick, index }) {
  const { isDark } = useTheme()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const name = country.name?.common || 'Unknown'
  const capital = country.capital?.[0] || 'N/A'
  const population = formatPopulation(country.population)
  const region = country.region || 'Unknown'
  const flag = country.flags?.svg || country.flags?.png
  const code = country.cca3
  const regionColor = REGION_COLORS[region] || '#6B7280'

  const favorite = isFavorite(code)

  const handleFav = (e) => {
    e.stopPropagation()
    toggleFavorite(code)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.6) }}
      layout
      className={`country-card group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 ${
        isDark
          ? 'bg-[#0E1318] border-[#1E2A35] hover:border-cyan-400/30 hover:shadow-cyan-glow'
          : 'bg-white border-gray-200 hover:border-cyan-500/30 hover:shadow-lg'
      }`}
      onClick={() => onClick(country)}
      whileHover={{ y: -4 }}
    >
      {/* Flag Area */}
      <div className={`relative overflow-hidden h-44 ${isDark ? 'bg-[#141B22]' : 'bg-gray-50'}`}>
        {!imgLoaded && !imgError && (
          <div className={`absolute inset-0 flex items-center justify-center ${isDark ? 'bg-[#141B22]' : 'bg-gray-100'}`}>
            <div className={`w-8 h-8 rounded-full border-2 border-t-transparent animate-spin ${isDark ? 'border-cyan-400/40' : 'border-cyan-500/40'}`} />
          </div>
        )}
        {flag && !imgError ? (
          <img
            src={flag}
            alt={`${name} flag`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center text-4xl ${isDark ? 'bg-[#141B22]' : 'bg-gray-100'}`}>
            🌍
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite Button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={handleFav}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
            favorite
              ? 'bg-red-500/90 text-white'
              : isDark
                ? 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-white'
                : 'bg-white/60 text-gray-500 hover:bg-white/80 hover:text-gray-700'
          }`}
        >
          {favorite ? <RiHeartFill className="text-sm" /> : <RiHeartLine className="text-sm" />}
        </motion.button>

        {/* Region Tag */}
        <div className="absolute bottom-3 left-3">
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium tracking-wider"
            style={{
              background: `${regionColor}22`,
              color: regionColor,
              border: `1px solid ${regionColor}44`,
            }}
          >
            {region}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4">
        <h3 className={`font-display font-bold text-base leading-tight mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {name}
        </h3>

        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2">
            <RiMapPinLine className={`text-sm flex-shrink-0 ${isDark ? 'text-cyan-400/70' : 'text-cyan-600/70'}`} />
            <span className={`text-xs font-body truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {capital}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <RiGroupLine className={`text-sm flex-shrink-0 ${isDark ? 'text-cyan-400/70' : 'text-cyan-600/70'}`} />
            <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {population}
            </span>
          </div>
        </div>

        <button
          className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-display font-semibold tracking-wide uppercase transition-all duration-200 ${
            isDark
              ? 'bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20 border border-cyan-400/20 hover:border-cyan-400/40'
              : 'bg-cyan-500/10 text-cyan-700 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-500/40'
          }`}
        >
          View Details
          <RiArrowRightLine className="text-sm" />
        </button>
      </div>
    </motion.div>
  )
}
