import { motion } from 'framer-motion'

function loadStats() {
  try {
    const saved = localStorage.getItem('cyber_memory_stats')
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export default function CyberStats({ onBack }) {
  const stats = loadStats()

  const defaultStats = {
    gamesPlayed: 0,
    totalScore: 0,
    bestScore: 0,
    bestTime: null,
    totalMatches: 0,
    totalMoves: 0,
  }

  const s = stats || defaultStats

  const statItems = [
    { label: 'GAMES PLAYED', value: s.gamesPlayed, accent: 'purple' },
    { label: 'BEST SCORE', value: s.bestScore, accent: 'cyan' },
    { label: 'TOTAL SCORE', value: s.totalScore, accent: 'purple' },
    { label: 'TOTAL MATCHES', value: s.totalMatches, accent: 'pink' },
    { label: 'TOTAL MOVES', value: s.totalMoves, accent: 'cyan' },
    {
      label: 'BEST TIME',
      value: s.bestTime ? `${String(Math.floor(s.bestTime / 60)).padStart(2, '0')}:${String(s.bestTime % 60).padStart(2, '0')}` : '--:--',
      accent: 'pink',
    },
    {
      label: 'ACCURACY',
      value: s.totalMoves > 0 ? `${Math.round((s.totalMatches * 2 / s.totalMoves) * 100)}%` : '--',
      accent: 'purple',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen px-4"
    >
      <div className="glass-strong rounded-sm p-8 max-w-sm w-full">
        <h2 className="text-2xl font-audiowide text-cyber-purple text-shadow-neon mb-6 text-center">
          CYBER STATS
        </h2>

        <div className="space-y-2">
          {statItems.map(item => (
            <div
              key={item.label}
              className="glass rounded-sm px-4 py-3 flex items-center justify-between"
            >
              <span className="text-[10px] font-orbitron tracking-[0.2em] text-cyber-purple/60">
                {item.label}
              </span>
              <span
                className={`font-rajdhani text-lg font-semibold ${
                  item.accent === 'purple'
                    ? 'text-cyber-purple'
                    : item.accent === 'cyan'
                    ? 'text-cyber-cyan'
                    : 'text-cyber-pink'
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {!stats && (
          <p className="text-center text-cyber-purple/30 text-xs font-orbitron tracking-wider mt-4">
            NO DATA TRANSMITTED
          </p>
        )}

        <motion.button
          className="w-full mt-6 py-3 font-orbitron text-sm tracking-[0.15em] rounded-sm cursor-pointer"
          style={{
            border: '1px solid rgba(168,85,247,0.3)',
            color: '#A855F7',
            background: 'transparent',
          }}
          whileHover={{
            background: 'rgba(168,85,247,0.1)',
            boxShadow: '0 0 20px rgba(168,85,247,0.2)',
          }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
        >
          ← BACK
        </motion.button>
      </div>
    </motion.div>
  )
}
