import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiGlobeLine, RiMoonLine, RiSunLine, RiMenuLine, RiCloseLine, RiHeartLine, RiBarChartLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'
import { useFavorites } from '../context/FavoritesContext'

export default function Navbar({ onShowFavorites, showFavorites, activeSection, onNav }) {
  const { isDark, toggleTheme } = useTheme()
  const { favorites } = useFavorites()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Explore', id: 'explore' },
    { label: 'Stats', id: 'stats' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? isDark
              ? 'bg-[#080C10]/90 backdrop-blur-xl border-b border-cyan-400/10 shadow-[0_1px_0_rgba(34,211,238,0.05)]'
              : 'bg-white/90 backdrop-blur-xl border-b border-cyan-500/10 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2.5 cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className={`relative w-8 h-8 rounded-lg flex items-center justify-center ${
                isDark ? 'bg-cyan-400/10 border border-cyan-400/30' : 'bg-cyan-500/10 border border-cyan-500/20'
              }`}>
                <RiGlobeLine className={`text-lg ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isDark ? 'bg-cyan-400/10' : 'bg-cyan-500/10'
                }`} />
              </div>
              <span className={`font-display font-bold text-xl tracking-tight ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Atlas<span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}>X</span>
              </span>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => onNav?.(link.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 ${
                    activeSection === link.id
                      ? isDark
                        ? 'text-cyan-400 bg-cyan-400/10'
                        : 'text-cyan-600 bg-cyan-500/10'
                      : isDark
                        ? 'text-gray-400 hover:text-white hover:bg-white/5'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <button
                onClick={onShowFavorites}
                className={`relative px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 flex items-center gap-2 ${
                  showFavorites
                    ? isDark
                      ? 'text-cyan-400 bg-cyan-400/10'
                      : 'text-cyan-600 bg-cyan-500/10'
                    : isDark
                      ? 'text-gray-400 hover:text-white hover:bg-white/5'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <RiHeartLine className="text-base" />
                Saved
                {favorites.length > 0 && (
                  <span className={`w-4 h-4 rounded-full text-xs flex items-center justify-center font-mono font-bold ${
                    isDark ? 'bg-cyan-400 text-black' : 'bg-cyan-600 text-white'
                  }`}>
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isDark ? 'moon' : 'sun'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDark ? <RiSunLine className="text-lg" /> : <RiMoonLine className="text-lg" />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(o => !o)}
                className={`md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
                }`}
              >
                {mobileOpen ? <RiCloseLine className="text-lg" /> : <RiMenuLine className="text-lg" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`md:hidden overflow-hidden border-t ${
                isDark ? 'border-white/10 bg-[#080C10]/95 backdrop-blur-xl' : 'border-gray-200 bg-white/95 backdrop-blur-xl'
              }`}
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(link => (
                  <button
                    key={link.id}
                    onClick={() => { onNav?.(link.id); setMobileOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-body font-medium transition-colors ${
                      isDark ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => { onShowFavorites?.(); setMobileOpen(false) }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-body font-medium transition-colors flex items-center gap-2 ${
                    isDark ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <RiHeartLine />
                  Saved Countries
                  {favorites.length > 0 && (
                    <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-mono font-bold ${
                      isDark ? 'bg-cyan-400 text-black' : 'bg-cyan-600 text-white'
                    }`}>
                      {favorites.length}
                    </span>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
