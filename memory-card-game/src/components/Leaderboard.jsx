import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function loadScores() {
  try {
    const saved = localStorage.getItem('cyber_memory_leaderboard')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32']

export default function Leaderboard({ onBack }) {
  const [scores, setScores] = useState([])

  useEffect(() => {
    setScores(loadScores())
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen px-4"
    >
      <div className="glass-strong rounded-sm p-8 max-w-sm w-full">
        <h2 className="text-2xl font-audiowide text-cyber-cyan text-shadow-cyan mb-6 text-center">
          LEADERBOARD
        </h2>

        {scores.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🏆</div>
            <p className="text-cyber-purple/40 font-orbitron text-xs tracking-[0.2em]">
              NO SCORES RECORDED
            </p>
            <p className="text-cyber-purple/20 font-rajdhani text-sm mt-2">
              Complete a game to upload your data
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {scores.slice(0, 10).map((entry, i) => (
              <motion.div
                key={`${entry.score}-${entry.time}-${i}`}
                className="glass rounded-sm px-4 py-3 flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span
                  className="w-6 text-center font-audiowide text-sm"
                  style={{
                    color: i < 3 ? medalColors[i] : 'rgba(168,85,247,0.4)',
                  }}
                >
                  {i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}
                </span>
                <div className="flex-1">
                  <div className="font-orbitron text-sm text-cyber-purple">
                    {entry.score?.toLocaleString() || 0} pts
                  </div>
                  <div className="text-[10px] font-rajdhani text-cyber-purple/40 tracking-wider">
                    {entry.moves} moves · {entry.difficulty?.toUpperCase() || 'N/A'}
                  </div>
                </div>
                <div className="font-rajdhani text-xs text-cyber-cyan/60">
                  {entry.timeDisplay || '--:--'}
                </div>
              </motion.div>
            ))}
          </div>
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
