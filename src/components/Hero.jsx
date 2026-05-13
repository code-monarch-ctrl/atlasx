import { useRef } from 'react'
import { motion } from 'framer-motion'
import { RiSearchLine, RiGlobalLine, RiFlashlightLine } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'

export default function Hero({ onSearch, totalCountries }) {
  const { isDark } = useTheme()
  const inputRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    const val = inputRef.current?.value || ''
    onSearch(val)
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (e) => {
    onSearch(e.target.value)
  }

  const stats = [
    { label: 'Countries', value: totalCountries || '250+', icon: RiGlobalLine },
    { label: 'Live Data', value: 'Real-time', icon: RiFlashlightLine },
    { label: 'Data Points', value: '40+', icon: RiSearchLine },
  ]

  return (
    <section className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16 ${
      isDark ? 'bg-[#080C10]' : 'bg-[#F0F4F8]'
    }`}>
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Orbs */}
      <div className={`neon-orb absolute top-1/4 left-1/4 w-96 h-96 opacity-20 ${
        isDark ? 'bg-cyan-400' : 'bg-cyan-500'
      }`} style={{ transform: 'translate(-50%, -50%)' }} />
      <div className={`neon-orb absolute bottom-1/4 right-1/4 w-64 h-64 opacity-10 ${
        isDark ? 'bg-blue-500' : 'bg-blue-400'
      }`} style={{ transform: 'translate(50%, 50%)' }} />

      {/* Animated lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute h-px w-full opacity-20 ${isDark ? 'bg-cyan-400' : 'bg-cyan-500'}`}
            style={{ top: `${25 + i * 25}%` }}
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{ scaleX: [0, 1, 0] }}
            transition={{
              duration: 4,
              delay: i * 1.2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono tracking-widest uppercase ${
            isDark
              ? 'border-cyan-400/30 bg-cyan-400/5 text-cyan-400'
              : 'border-cyan-500/30 bg-cyan-500/5 text-cyan-600'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isDark ? 'bg-cyan-400' : 'bg-cyan-500'}`} />
            Live Intelligence Feed Active
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          Explore the world
          <br />
          <span className={`relative inline-block ${isDark ? 'text-cyan-400 glow-text' : 'text-cyan-600'}`}>
            through live
            <motion.span
              className={`absolute bottom-0 left-0 h-0.5 ${isDark ? 'bg-cyan-400' : 'bg-cyan-600'}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              style={{ transformOrigin: 'left' }}
            />
          </span>
          {' '}country
          <br />
          intelligence.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className={`max-w-xl mx-auto text-base sm:text-lg leading-relaxed mb-10 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          AtlasX transforms live global country data into a clean, futuristic discovery experience — real intelligence, beautifully rendered.
        </motion.p>

        {/* Search Bar */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          onSubmit={handleSubmit}
          className="relative max-w-lg mx-auto mb-16"
        >
          <div className={`relative rounded-2xl p-1 border-animate ${
            isDark ? 'border border-cyan-400/30' : 'border border-cyan-500/30'
          }`}
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(34,211,238,0.05), rgba(14,19,24,0.8))'
              : 'linear-gradient(135deg, rgba(6,182,212,0.05), rgba(255,255,255,0.9))',
            boxShadow: isDark
              ? '0 0 40px rgba(34,211,238,0.15), 0 4px 24px rgba(0,0,0,0.4)'
              : '0 0 20px rgba(6,182,212,0.1), 0 4px 24px rgba(0,0,0,0.1)',
          }}>
            <div className="flex items-center gap-3 px-4 py-3">
              <RiSearchLine className={`text-xl flex-shrink-0 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search any country, capital, or region..."
                onChange={handleChange}
                className={`flex-1 bg-transparent outline-none text-sm sm:text-base font-body ${
                  isDark
                    ? 'text-white placeholder-gray-500'
                    : 'text-gray-900 placeholder-gray-400'
                }`}
              />
              <button
                type="submit"
                className={`hidden sm:block px-4 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase transition-all duration-200 ${
                  isDark
                    ? 'bg-cyan-400 text-black hover:bg-cyan-300'
                    : 'bg-cyan-600 text-white hover:bg-cyan-700'
                }`}
              >
                Search
              </button>
            </div>
          </div>
        </motion.form>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-8 sm:gap-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className={`font-display font-bold text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {stat.value}
              </div>
              <div className={`text-xs font-mono tracking-wider uppercase mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-xs font-mono tracking-widest uppercase ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`w-px h-8 ${isDark ? 'bg-gradient-to-b from-cyan-400/50 to-transparent' : 'bg-gradient-to-b from-cyan-500/50 to-transparent'}`}
        />
      </motion.div>
    </section>
  )
}
