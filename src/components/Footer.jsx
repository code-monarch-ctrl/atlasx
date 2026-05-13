import { RiGlobeLine, RiGithubLine, RiHeartFill } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDark } = useTheme()

  return (
    <footer className={`border-t py-12 ${isDark ? 'border-[#1E2A35] bg-[#080C10]' : 'border-gray-200 bg-[#F0F4F8]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-cyan-400/10 border border-cyan-400/30' : 'bg-cyan-500/10 border border-cyan-500/20'}`}>
              <RiGlobeLine className={`text-sm ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
            </div>
            <span className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Atlas<span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}>X</span>
            </span>
          </div>

          <p className={`text-xs font-body text-center ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Powered by{' '}
            <a
              href="https://restcountries.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-2 ${isDark ? 'text-gray-500 hover:text-cyan-400' : 'text-gray-400 hover:text-cyan-600'}`}
            >
              REST Countries API
            </a>
            {' '}· Built with React + Vite
          </p>

          <div className={`text-xs font-mono flex items-center gap-1.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Made with <RiHeartFill className="text-red-500 text-xs" /> for explorers
          </div>
        </div>
      </div>
    </footer>
  )
}
