import { motion } from 'framer-motion'

const jpLabels = {
  SCORE: '得点',
  TIME: '時間',
  MOVES: '手数',
  STREAK: '連続',
}

function StatBox({ label, value, accent = 'purple', format }) {
  const colorMap = {
    purple: { text: 'text-cyber-purple', border: 'border-cyber-purple/20', glow: 'shadow-neon' },
    cyan: { text: 'text-cyber-cyan', border: 'border-cyber-cyan/20', glow: 'shadow-cyan' },
    pink: { text: 'text-cyber-pink', border: 'border-cyber-pink/20', glow: 'shadow-pink' },
  }
  const c = colorMap[accent]

  return (
    <motion.div
      className={`glass rounded-sm px-4 py-2 min-w-[100px] ${c.border} ${c.glow}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <span className="text-[9px] font-orbitron tracking-[0.2em] text-cyber-purple/50">
          {label}
        </span>
        <span className="text-[7px] font-noto-jp text-cyber-purple/30 tracking-wider">
          {jpLabels[label]}
        </span>
      </div>
      <div className={`text-lg font-rajdhani font-semibold ${c.text} text-center`}>
        {format ? format(value) : value}
      </div>
    </motion.div>
  )
}

function ComboDisplay({ combo }) {
  if (combo < 2) return null

  const intensity = Math.min(combo / 10, 1)

  return (
    <motion.div
      className="absolute top-24 right-6"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
    >
      <motion.div
        className="font-audiowide text-2xl tracking-wider text-center"
        style={{
          color: `rgba(244, 114, 182, ${0.5 + intensity * 0.5})`,
          textShadow: `0 0 ${10 + intensity * 20}px rgba(244, 114, 182, ${0.3 + intensity * 0.5})`,
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 0.3 }}
      >
        x{combo}
      </motion.div>
      <div
        className="text-[10px] font-orbitron tracking-[0.2em] text-center"
        style={{ color: `rgba(244, 114, 182, ${0.3 + intensity * 0.5})` }}
      >
        COMBO
      </div>
      <div
        className="text-[7px] font-noto-jp tracking-wider text-center"
        style={{ color: `rgba(244, 114, 182, ${0.2 + intensity * 0.3})` }}
      >
        コンボ
      </div>
    </motion.div>
  )
}

export default function HUD({ score, moves, combo, bestCombo, time, timerFormat }) {
  return (
    <div className="relative z-20 w-full px-4 pt-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <StatBox label="SCORE" value={score} accent="purple" />
        <StatBox label="TIME" value={time} format={timerFormat} accent="cyan" />
        <StatBox label="MOVES" value={moves} accent="pink" />
        <StatBox label="STREAK" value={bestCombo} accent="cyan" />
      </div>
      <ComboDisplay combo={combo} />
    </div>
  )
}
