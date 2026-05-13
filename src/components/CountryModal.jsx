import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiCloseLine, RiMapPinLine, RiGroupLine, RiGlobalLine,
  RiMoneyDollarCircleLine, RiTimeLine, RiMapLine, RiHeartLine,
  RiHeartFill, RiExternalLinkLine, RiEarthLine, RiFlag2Line
} from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'
import { useFavorites } from '../context/FavoritesContext'
import { fetchCountryByCode } from '../services/api'

function formatPopulation(pop) {
  if (!pop) return 'N/A'
  return pop.toLocaleString()
}

function InfoRow({ icon: Icon, label, value, link }) {
  const { isDark } = useTheme()
  if (!value || value === 'N/A') return null

  return (
    <div className={`flex items-start gap-3 py-3 border-b last:border-0 ${isDark ? 'border-[#1E2A35]' : 'border-gray-100'}`}>
      <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-cyan-400/10' : 'bg-cyan-500/10'}`}>
        <Icon className={`text-sm ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-xs font-mono uppercase tracking-wider mb-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          {label}
        </div>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-body flex items-center gap-1 ${isDark ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'}`}
          >
            Open in Google Maps
            <RiExternalLinkLine className="text-xs" />
          </a>
        ) : (
          <div className={`text-sm font-body break-words ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            {value}
          </div>
        )}
      </div>
    </div>
  )
}

export default function CountryModal({ country, onClose, allCountries }) {
  const { isDark } = useTheme()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [coatError, setCoatError] = useState(false)
  const [fullCountry, setFullCountry] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (country?.cca3) {
      setLoading(true)
      fetchCountryByCode(country.cca3)
        .then(data => {
          setFullCountry(data)
          setLoading(false)
        })
        .catch(err => {
          console.error('Failed to fetch country details:', err)
          setFullCountry(country) // fallback to partial data
          setLoading(false)
        })
    }
  }, [country?.cca3])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  if (!country) return null

  const displayCountry = fullCountry || country

  const name = displayCountry.name?.common || 'Unknown'
  const officialName = displayCountry.name?.official || name
  const nativeName = displayCountry.name?.nativeName
    ? Object.values(displayCountry.name.nativeName)[0]?.common || name
    : name
  const capital = displayCountry.capital?.[0] || 'N/A'
  const population = formatPopulation(displayCountry.population)
  const region = displayCountry.region || 'N/A'
  const subregion = displayCountry.subregion || 'N/A'
  const flag = displayCountry.flags?.svg || displayCountry.flags?.png
  const coat = displayCountry.coatOfArms?.svg || displayCountry.coatOfArms?.png
  const timezones = displayCountry.timezones?.join(', ') || 'N/A'
  const mapsLink = displayCountry.maps?.googleMaps
  const code = displayCountry.cca3
  const favorite = isFavorite(code)

  const currencies = displayCountry.currencies
    ? Object.values(displayCountry.currencies).map(c => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ')
    : 'N/A'

  const languages = displayCountry.languages
    ? Object.values(displayCountry.languages).join(', ')
    : 'N/A'

  const borders = displayCountry.borders?.length > 0
    ? displayCountry.borders.map(code => {
        const b = allCountries?.find(c => c.cca3 === code)
        return b ? b.name?.common : code
      }).join(', ')
    : 'No land borders'

  const tld = displayCountry.tld?.join(', ') || 'N/A'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 modal-backdrop bg-black/60" />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col border ${
            isDark
              ? 'bg-[#0E1318] border-[#1E2A35]'
              : 'bg-white border-gray-200'
          }`}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`relative flex-shrink-0 border-b ${isDark ? 'border-[#1E2A35]' : 'border-gray-100'}`}>
            {/* Flag Background */}
            <div className="relative h-48 overflow-hidden">
              {flag && (
                <img
                  src={flag}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <RiCloseLine className="text-lg" />
              </button>

              {/* Favorite */}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleFavorite(code)}
                className={`absolute top-4 right-16 w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-200 ${
                  favorite ? 'bg-red-500/80 text-white' : 'bg-black/40 text-white/80 hover:bg-black/60'
                }`}
              >
                {favorite ? <RiHeartFill className="text-sm" /> : <RiHeartLine className="text-sm" />}
              </motion.button>

              {/* Country Name */}
              <div className="absolute bottom-4 left-5 right-5">
                <h2 className="font-display font-extrabold text-2xl text-white leading-tight">
                  {name}
                </h2>
                <p className="text-white/60 text-sm font-body mt-0.5 truncate">{officialName}</p>
              </div>

              {/* Coat of Arms */}
              {coat && !coatError && (
                <div className="absolute bottom-4 right-5">
                  <img
                    src={coat}
                    alt="Coat of Arms"
                    onError={() => setCoatError(true)}
                    className="h-12 w-12 object-contain drop-shadow-lg"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-5 py-4">
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Population', value: population },
                  { label: 'Region', value: region },
                  { label: 'Capital', value: capital },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className={`rounded-xl p-3 text-center border ${
                      isDark ? 'bg-[#141B22] border-[#1E2A35]' : 'bg-gray-50 border-gray-100'
                    }`}
                  >
                    <div className={`font-display font-bold text-sm mb-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {stat.value}
                    </div>
                    <div className={`text-xs font-mono uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Info Rows */}
              <div className={`rounded-xl border divide-y overflow-hidden ${isDark ? 'bg-[#141B22] border-[#1E2A35] divide-[#1E2A35]' : 'bg-white border-gray-100 divide-gray-100'}`}>
                <InfoRow icon={RiFlag2Line} label="Native Name" value={nativeName} />
                <InfoRow icon={RiEarthLine} label="Subregion" value={subregion} />
                <InfoRow icon={RiMoneyDollarCircleLine} label="Currencies" value={currencies} />
                <InfoRow icon={RiGlobalLine} label="Languages" value={languages} />
                <InfoRow icon={RiTimeLine} label="Timezones" value={timezones} />
                <InfoRow icon={RiMapLine} label="Land Borders" value={borders} />
                <InfoRow icon={RiGlobalLine} label="Top-Level Domain" value={tld} />
                <InfoRow icon={RiMapPinLine} label="Google Maps" value={mapsLink} link={mapsLink} />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
