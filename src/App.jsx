import { useState, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { FavoritesProvider, useFavorites } from './context/FavoritesContext'
import { useCountries, useFilteredCountries } from './hooks/useCountries'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchFilter from './components/SearchFilter'
import CountriesGrid from './components/CountriesGrid'
import CountryModal from './components/CountryModal'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'
import ComparePanel from './components/ComparePanel'
import { RiScalesLine, RiCloseLine } from 'react-icons/ri'

function AppContent() {
  const { isDark } = useTheme()
  const { favorites } = useFavorites()
  const { countries, loading, error } = useCountries()

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [sort, setSort] = useState('name-asc')
  const [showFavorites, setShowFavorites] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [compareList, setCompareList] = useState([])
  const [showCompare, setShowCompare] = useState(false)

  const exploreRef = useRef()

  const filtered = useFilteredCountries(countries, {
    search, region, sort, showFavorites, favorites,
  })

  const handleSearchFromHero = useCallback((val) => {
    setSearch(val)
    if (val) {
      setTimeout(() => {
        exploreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [])

  const handleNav = (id) => {
    if (id === 'explore') {
      exploreRef.current?.scrollIntoView({ behavior: 'smooth' })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const toggleCompare = (country) => {
    setCompareList(prev => {
      if (prev.find(c => c.cca3 === country.cca3)) {
        return prev.filter(c => c.cca3 !== country.cca3)
      }
      if (prev.length >= 4) return prev
      return [...prev, country]
    })
  }

  const removeFromCompare = (code) => {
    setCompareList(prev => prev.filter(c => c.cca3 !== code))
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#080C10]' : 'bg-[#F0F4F8]'}`}>
      {/* Scanline effect */}
      {isDark && <div className="scanline" />}

      <Navbar
        onShowFavorites={() => setShowFavorites(v => !v)}
        showFavorites={showFavorites}
        onNav={handleNav}
      />

      <Hero
        onSearch={handleSearchFromHero}
        totalCountries={countries.length}
      />

      <StatsSection countries={countries} />

      {/* Explore Section */}
      <section
        id="explore"
        ref={exploreRef}
        className={`min-h-screen ${isDark ? 'bg-[#080C10]' : 'bg-[#F0F4F8]'}`}
      >
        <SearchFilter
          search={search}
          setSearch={setSearch}
          region={region}
          setRegion={setRegion}
          sort={sort}
          setSort={setSort}
          showFavorites={showFavorites}
          setShowFavorites={setShowFavorites}
          resultCount={filtered.length}
          totalCount={countries.length}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Compare Bar */}
          <AnimatePresence>
            {compareList.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-6 flex flex-wrap items-center gap-3 p-4 rounded-2xl border ${
                  isDark ? 'bg-[#141B22] border-cyan-400/20' : 'bg-white border-cyan-500/20'
                }`}
              >
                <RiScalesLine className={isDark ? 'text-cyan-400' : 'text-cyan-600'} />
                <span className={`text-sm font-body ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  Comparing:
                </span>
                <div className="flex flex-wrap gap-2 flex-1">
                  {compareList.map(c => (
                    <div
                      key={c.cca3}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border ${
                        isDark ? 'bg-cyan-400/10 border-cyan-400/20 text-cyan-400' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-700'
                      }`}
                    >
                      <img src={c.flags?.svg || c.flags?.png} alt="" className="h-3 w-5 object-cover rounded-sm" />
                      {c.name?.common}
                      <button onClick={() => removeFromCompare(c.cca3)}>
                        <RiCloseLine className="text-xs" />
                      </button>
                    </div>
                  ))}
                </div>
                {compareList.length >= 2 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowCompare(true)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-display font-semibold ${
                      isDark ? 'bg-cyan-400 text-black hover:bg-cyan-300' : 'bg-cyan-600 text-white hover:bg-cyan-700'
                    }`}
                  >
                    Compare Now
                  </motion.button>
                )}
                <button
                  onClick={() => setCompareList([])}
                  className={`text-xs font-mono ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  Clear
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <CountriesGrid
            countries={filtered}
            loading={loading}
            error={error}
            onCountryClick={setSelectedCountry}
          />
        </div>
      </section>

      <Footer />

      {/* Country Modal */}
      <AnimatePresence>
        {selectedCountry && (
          <CountryModal
            country={selectedCountry}
            onClose={() => setSelectedCountry(null)}
            allCountries={countries}
          />
        )}
      </AnimatePresence>

      {/* Compare Panel */}
      <AnimatePresence>
        {showCompare && compareList.length >= 2 && (
          <ComparePanel
            countries={compareList}
            onClose={() => setShowCompare(false)}
            onRemove={removeFromCompare}
          />
        )}
      </AnimatePresence>

      {/* Floating Compare FAB - only on mobile when items selected */}
      <AnimatePresence>
        {compareList.length >= 2 && !showCompare && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCompare(true)}
            className="fixed bottom-6 right-6 z-40 sm:hidden flex items-center gap-2 px-5 py-3 rounded-full font-display font-bold text-sm shadow-cyan-glow-lg"
            style={{ background: 'linear-gradient(135deg, #06B6D4, #22D3EE)', color: '#080C10' }}
          >
            <RiScalesLine />
            Compare ({compareList.length})
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <AppContent />
      </FavoritesProvider>
    </ThemeProvider>
  )
}
