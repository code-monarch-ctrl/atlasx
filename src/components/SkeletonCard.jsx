import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function SkeletonCard() {
  const { isDark } = useTheme()

  const shimmer = isDark ? 'bg-[#1E2A35]' : 'bg-gray-200'
  const base = isDark ? 'bg-[#0E1318] border-[#1E2A35]' : 'bg-white border-gray-200'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`rounded-2xl overflow-hidden border ${base}`}
    >
      <div className={`h-44 ${isDark ? 'bg-[#141B22]' : 'bg-gray-100'} relative overflow-hidden`}>
        <div className="absolute inset-0 skeleton-wave" />
      </div>
      <div className="p-4 space-y-3">
        <div className={`h-4 rounded-lg w-3/4 ${shimmer} animate-pulse`} />
        <div className={`h-3 rounded-lg w-1/2 ${shimmer} animate-pulse`} />
        <div className={`h-3 rounded-lg w-2/3 ${shimmer} animate-pulse`} />
        <div className={`h-8 rounded-lg mt-4 ${shimmer} animate-pulse`} />
      </div>
    </motion.div>
  )
}
