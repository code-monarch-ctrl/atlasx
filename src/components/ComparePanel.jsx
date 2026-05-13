import { motion, AnimatePresence } from 'framer-motion'
import { RiCloseLine, RiScalesLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'

function fmt(n) {
  if (!n) return 'N/A'
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B'
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
  if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K'
  return n.toLocaleString()
}

export default function ComparePanel({ countries, onClose, onRemove }) {
  const { isDark } = useTheme()

  if (!countries || countries.length < 2) return null

  const rows = [
    { label: 'Capital', get: c => c.capital?.[0] || 'N/A' },
    { label: 'Population', get: c => fmt(c.population) },
    { label: 'Area (km²)', get: c => c.area ? (c.area / 1000).toFixed(0) + 'K' : 'N/A' },
    { label: 'Region', get: c => c.region || 'N/A' },
    { label: 'Subregion', get: c => c.subregion || 'N/A' },
    { label: 'Languages', get: c => c.languages ? Object.values(c.languages).slice(0, 2).join(', ') : 'N/A' },
    { label: 'Currency', get: c => c.currencies ? Object.values(c.currencies)[0]?.name : 'N/A' },
    { label: 'Timezones', get: c => c.timezones?.[0] || 'N/A' },
    { label: 'Landlocked', get: c => c.landlocked ? 'Yes' : 'No' },
    { label: 'Borders', get: c => c.borders?.length ? c.borders.length + ' countries' : 'None' },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden flex flex-col border ${
            isDark ? 'bg-[#0E1318] border-[#1E2A35]' : 'bg-white border-gray-200'
          }`}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`flex items-center justify-between px-5 py-4 border-b flex-shrink-0 ${isDark ? 'border-[#1E2A35]' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2">
              <RiScalesLine className={isDark ? 'text-cyan-400' : 'text-cyan-600'} />
              <span className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Compare Countries
              </span>
            </div>
            <button onClick={onClose} className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'hover:bg-white/5 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
              <RiCloseLine />
            </button>
          </div>

          {/* Country Headers */}
          <div className={`grid border-b flex-shrink-0 ${isDark ? 'border-[#1E2A35]' : 'border-gray-100'}`} style={{ gridTemplateColumns: `160px repeat(${countries.length}, 1fr)` }}>
            <div className={`px-4 py-3 text-xs font-mono uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Field</div>
            {countries.map(c => (
              <div key={c.cca3} className={`px-3 py-3 flex items-center gap-2 border-l ${isDark ? 'border-[#1E2A35]' : 'border-gray-100'}`}>
                <img src={c.flags?.svg || c.flags?.png} alt="" className="h-5 w-7 object-cover rounded-sm flex-shrink-0" />
                <span className={`text-xs font-display font-semibold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {c.name?.common}
                </span>
                <button
                  onClick={() => onRemove(c.cca3)}
                  className={`ml-auto flex-shrink-0 text-xs ${isDark ? 'text-gray-600 hover:text-gray-300' : 'text-gray-300 hover:text-gray-500'}`}
                >
                  <RiCloseLine />
                </button>
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="overflow-y-auto flex-1">
            {rows.map((row, i) => (
              <div
                key={row.label}
                className={`grid border-b last:border-0 ${isDark ? 'border-[#1E2A35]' : 'border-gray-50'}`}
                style={{ gridTemplateColumns: `160px repeat(${countries.length}, 1fr)` }}
              >
                <div className={`px-4 py-3 text-xs font-mono uppercase tracking-wider flex-shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {row.label}
                </div>
                {countries.map(c => (
                  <div
                    key={c.cca3}
                    className={`px-3 py-3 text-xs font-body border-l ${isDark ? 'border-[#1E2A35] text-gray-300' : 'border-gray-50 text-gray-600'}`}
                  >
                    {row.get(c)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
