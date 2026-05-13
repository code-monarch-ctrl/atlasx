import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiSearchLine, RiFilterLine, RiSortAsc, RiCloseLine, RiHeartLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania']
const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'pop-desc', label: 'Population ↓' },
  { value: 'pop-asc', label: 'Population ↑' },
  { value: 'area-desc', label: 'Largest Area' },
]

export default function SearchFilter({
  search, setSearch,
  region, setRegion,
  sort, setSort,
  showFavorites, setShowFavorites,
  resultCount,
  totalCount,
}) {
  const { isDark } = useTheme()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const inputBase = `flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-body outline-none transition-all duration-200 ${
    isDark
      ? 'bg-[#141B22] border-[#1E2A35] text-white hover:border-cyan-400/30 focus-within:border-cyan-400/50'
      : 'bg-white border-gray-200 text-gray-900 hover:border-cyan-500/30 focus-within:border-cyan-500/50'
  }`

  const selectBase = `bg-transparent outline-none cursor-pointer text-sm font-body ${
    isDark ? 'text-white' : 'text-gray-800'
  }`

  return (
    <div className={`sticky top-16 z-40 border-b transition-colors duration-300 ${
      isDark
        ? 'bg-[#080C10]/95 backdrop-blur-xl border-[#1E2A35]'
        : 'bg-[#F0F4F8]/95 backdrop-blur-xl border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Search */}
          <div className={`${inputBase} flex-1 min-w-0`}>
            <RiSearchLine className={`flex-shrink-0 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search countries..."
              className={`flex-1 bg-transparent outline-none text-sm font-body min-w-0 ${
                isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
              }`}
            />
            {search && (
              <button onClick={() => setSearch('')}>
                <RiCloseLine className={`flex-shrink-0 ${isDark ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-700'}`} />
              </button>
            )}
          </div>

          {/* Region Filter */}
          <div className={`${inputBase} hidden sm:flex`}>
            <RiFilterLine className={isDark ? 'text-cyan-400 flex-shrink-0' : 'text-cyan-600 flex-shrink-0'} />
            <select
              value={region}
              onChange={e => setRegion(e.target.value)}
              className={selectBase}
            >
              {REGIONS.map(r => (
                <option key={r} value={r} className={isDark ? 'bg-[#141B22]' : 'bg-white'}>
                  {r === 'All' ? 'All Regions' : r}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className={`${inputBase} hidden sm:flex`}>
            <RiSortAsc className={isDark ? 'text-cyan-400 flex-shrink-0' : 'text-cyan-600 flex-shrink-0'} />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className={selectBase}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value} className={isDark ? 'bg-[#141B22]' : 'bg-white'}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {/* Favorites Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFavorites(v => !v)}
            className={`hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-body transition-all duration-200 ${
              showFavorites
                ? isDark
                  ? 'bg-cyan-400/10 border-cyan-400/50 text-cyan-400'
                  : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-700'
                : isDark
                  ? 'bg-[#141B22] border-[#1E2A35] text-gray-400 hover:border-cyan-400/30'
                  : 'bg-white border-gray-200 text-gray-500 hover:border-cyan-500/30'
            }`}
          >
            <RiHeartLine className={showFavorites ? '' : ''} />
            Saved
          </motion.button>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(o => !o)}
            className={`sm:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-body transition-colors ${
              isDark
                ? 'bg-[#141B22] border-[#1E2A35] text-gray-300'
                : 'bg-white border-gray-200 text-gray-600'
            }`}
          >
            <RiFilterLine />
            Filters
          </button>
        </div>

        {/* Mobile Filters Panel */}
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sm:hidden mt-3 flex flex-wrap gap-2"
          >
            <div className={`${inputBase} flex-1 min-w-[160px]`}>
              <RiFilterLine className={isDark ? 'text-cyan-400' : 'text-cyan-600'} />
              <select
                value={region}
                onChange={e => setRegion(e.target.value)}
                className={`${selectBase} flex-1`}
              >
                {REGIONS.map(r => (
                  <option key={r} value={r} className={isDark ? 'bg-[#141B22]' : 'bg-white'}>
                    {r === 'All' ? 'All Regions' : r}
                  </option>
                ))}
              </select>
            </div>
            <div className={`${inputBase} flex-1 min-w-[160px]`}>
              <RiSortAsc className={isDark ? 'text-cyan-400' : 'text-cyan-600'} />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className={`${selectBase} flex-1`}
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value} className={isDark ? 'bg-[#141B22]' : 'bg-white'}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={() => setShowFavorites(v => !v)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-body transition-all ${
                showFavorites
                  ? isDark ? 'bg-cyan-400/10 border-cyan-400/50 text-cyan-400' : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-700'
                  : isDark ? 'bg-[#141B22] border-[#1E2A35] text-gray-400' : 'bg-white border-gray-200 text-gray-500'
              }`}
            >
              <RiHeartLine />
              Saved
            </button>
          </motion.div>
        )}

        {/* Results info */}
        <div className="mt-3 flex items-center justify-between">
          <div className={`text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            <span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}>{resultCount}</span>
            {' '}/{' '}{totalCount} countries
          </div>
          {(search || region !== 'All' || showFavorites) && (
            <button
              onClick={() => { setSearch(''); setRegion('All'); setShowFavorites(false) }}
              className={`text-xs font-mono transition-colors ${
                isDark ? 'text-gray-500 hover:text-cyan-400' : 'text-gray-400 hover:text-cyan-600'
              }`}
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
