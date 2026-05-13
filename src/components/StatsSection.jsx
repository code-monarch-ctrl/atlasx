import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const REGION_COLORS = {
  Africa: '#F59E0B',
  Americas: '#10B981',
  Asia: '#8B5CF6',
  Europe: '#3B82F6',
  Oceania: '#EC4899',
  Antarctic: '#6B7280',
}

function AnimatedNumber({ value }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {typeof value === 'number' ? value.toLocaleString() : value}
    </motion.span>
  )
}

export default function StatsSection({ countries }) {
  const { isDark } = useTheme()

  const stats = useMemo(() => {
    if (!countries.length) return null

    const byRegion = countries.reduce((acc, c) => {
      const r = c.region || 'Unknown'
      acc[r] = (acc[r] || 0) + 1
      return acc
    }, {})

    const totalPop = countries.reduce((s, c) => s + (c.population || 0), 0)
    const maxPop = [...countries].sort((a, b) => b.population - a.population)[0]
    const maxArea = [...countries].filter(c => c.area).sort((a, b) => b.area - a.area)[0]
    const withCapitals = countries.filter(c => c.capital?.length > 0).length

    return { byRegion, totalPop, maxPop, maxArea, withCapitals }
  }, [countries])

  if (!stats) return null

  const maxRegionCount = Math.max(...Object.values(stats.byRegion))

  const topStats = [
    {
      label: 'Total Countries',
      value: countries.length,
      sub: 'Worldwide',
    },
    {
      label: 'World Population',
      value: (stats.totalPop / 1e9).toFixed(1) + 'B',
      sub: 'Combined total',
    },
    {
      label: 'Most Populous',
      value: stats.maxPop?.name?.common || '—',
      sub: stats.maxPop ? (stats.maxPop.population / 1e9).toFixed(2) + 'B people' : '',
    },
    {
      label: 'Largest Country',
      value: stats.maxArea?.name?.common || '—',
      sub: stats.maxArea ? (stats.maxArea.area / 1e6).toFixed(1) + 'M km²' : '',
    },
  ]

  return (
    <section id="stats" className={`py-24 border-t ${isDark ? 'border-[#1E2A35]' : 'border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase mb-4 border ${
            isDark ? 'border-cyan-400/20 bg-cyan-400/5 text-cyan-400' : 'border-cyan-500/20 bg-cyan-500/5 text-cyan-700'
          }`}>
            Global Statistics
          </div>
          <h2 className={`font-display font-extrabold text-3xl sm:text-4xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
            World at a Glance
          </h2>
        </motion.div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {topStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-2xl p-5 border ${
                isDark ? 'bg-[#0E1318] border-[#1E2A35]' : 'bg-white border-gray-200'
              }`}
            >
              <div className={`text-xs font-mono uppercase tracking-widest mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {stat.label}
              </div>
              <div className={`font-display font-bold text-xl sm:text-2xl mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <AnimatedNumber value={stat.value} />
              </div>
              <div className={`text-xs font-body ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Region Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-2xl border p-6 ${isDark ? 'bg-[#0E1318] border-[#1E2A35]' : 'bg-white border-gray-200'}`}
        >
          <h3 className={`font-display font-bold text-lg mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Countries by Region
          </h3>
          <div className="space-y-4">
            {Object.entries(stats.byRegion)
              .sort((a, b) => b[1] - a[1])
              .map(([region, count], i) => {
                const color = REGION_COLORS[region] || '#6B7280'
                const pct = (count / maxRegionCount) * 100

                return (
                  <motion.div
                    key={region}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4"
                  >
                    <div className={`w-20 text-xs font-mono flex-shrink-0 text-right ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {region}
                    </div>
                    <div className="flex-1 relative">
                      <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#1E2A35]' : 'bg-gray-100'}`}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                    <div
                      className="w-8 text-xs font-mono font-bold flex-shrink-0"
                      style={{ color }}
                    >
                      {count}
                    </div>
                  </motion.div>
                )
              })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
