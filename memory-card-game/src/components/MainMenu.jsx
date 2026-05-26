import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function NeonLogo() {
  return (
    <div className="relative mb-8">
      <motion.h1
        className="text-5xl md:text-7xl font-audiowide tracking-wider text-cyber-purple chroma-text"
        animate={{ opacity: [1, 0.85, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ animation: 'flicker 3s linear infinite' }}
      >
        N∆ON
        <br />
        <span className="text-3xl md:text-5xl text-cyber-cyan text-shadow-cyan tracking-[0.3em]">
          MEMORY
        </span>
      </motion.h1>
      <motion.div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-cyber-purple to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.p
        className="mt-6 text-xs font-noto-jp text-cyber-purple/40 tracking-[0.3em]"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        記憶システム 起動中...
      </motion.p>
      <motion.p
        className="text-[10px] font-orbitron text-cyber-purple/20 tracking-[0.4em]"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        MEMORY SYSTEM ONLINE
      </motion.p>
    </div>
  )
}

function MenuButton({ label, jpLabel, onClick, icon, accent = 'purple' }) {
  const colorMap = {
    purple: {
      border: 'rgba(168,85,247,0.3)',
      hover: 'rgba(168,85,247,0.15)',
      glow: 'rgba(168,85,247,0.5)',
      shadow: '0 0 20px rgba(168,85,247,0.3)',
      text: '#A855F7',
    },
    cyan: {
      border: 'rgba(34,211,238,0.3)',
      hover: 'rgba(34,211,238,0.15)',
      glow: 'rgba(34,211,238,0.5)',
      shadow: '0 0 20px rgba(34,211,238,0.3)',
      text: '#22D3EE',
    },
    pink: {
      border: 'rgba(236,72,153,0.3)',
      hover: 'rgba(236,72,153,0.15)',
      glow: 'rgba(236,72,153,0.5)',
      shadow: '0 0 20px rgba(236,72,153,0.3)',
      text: '#EC4899',
    },
  }
  const c = colorMap[accent]

  return (
    <motion.button
      className="relative w-full max-w-xs py-3 px-6 font-orbitron text-sm tracking-[0.15em] rounded-sm overflow-hidden cursor-pointer group"
      style={{
        background: 'transparent',
        border: `1px solid ${c.border}`,
        color: c.text,
      }}
      whileHover={{
        background: c.hover,
        borderColor: c.glow,
        boxShadow: c.shadow,
        scale: 1.02,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        <span className="text-lg chroma-hover">{icon}</span>
        <span className="flex flex-col items-start">
          <span>{label}</span>
          {jpLabel && (
            <span className="text-[8px] font-noto-jp tracking-[0.2em] opacity-40">
              {jpLabel}
            </span>
          )}
        </span>
      </span>
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, transparent, ${c.glow}, transparent)`,
          opacity: 0,
        }}
        whileHover={{ opacity: 0.1, x: ['-100%', '100%'] }}
        transition={{ duration: 0.6 }}
      />
    </motion.button>
  )
}

function DifficultySelect({ current, onChange, onBack }) {
  const difficulties = [
    { key: 'easy', label: 'EASY', pairs: '6 pairs', desc: '4×3 grid' },
    { key: 'medium', label: 'MEDIUM', pairs: '10 pairs', desc: '5×4 grid' },
    { key: 'hard', label: 'HARD', pairs: '15 pairs', desc: '6×5 grid' },
    { key: 'core', label: 'HARDCORE', pairs: '40 pairs', desc: '9×9 + reactor' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center gap-4"
    >
      <h2 className="font-rajdhani text-2xl text-cyber-cyan text-shadow-cyan tracking-wider mb-2">
        SELECT DIFFICULTY
      </h2>
      <p className="text-[10px] font-noto-jp text-cyber-cyan/30 tracking-[0.3em] -mt-3 mb-2">
        難易度選択
      </p>
      {difficulties.map(d => (
        <motion.button
          key={d.key}
          className={`relative w-full max-w-xs py-3 px-6 font-orbitron text-sm tracking-[0.1em] rounded-sm cursor-pointer overflow-hidden ${
            current === d.key
              ? 'border-cyber-purple shadow-neon'
              : 'border-cyber-purple/20'
          }`}
          style={{
            background:
              current === d.key
                ? 'rgba(168,85,247,0.12)'
                : 'transparent',
            border: `1px solid ${
              current === d.key ? 'rgba(168,85,247,0.6)' : 'rgba(168,85,247,0.2)'
            }`,
          }}
          whileHover={{ scale: 1.02, background: 'rgba(168,85,247,0.08)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onChange(d.key)}
        >
          <div className="flex items-center justify-between w-full">
            <span className="text-cyber-purple">{d.label}</span>
            <span className="text-cyber-purple/50 text-[10px] tracking-wider">
              {d.pairs} · {d.desc}
            </span>
          </div>
        </motion.button>
      ))}
      <motion.button
        className="mt-4 text-xs font-orbitron text-cyber-purple/40 tracking-[0.2em] cursor-pointer"
        style={{ background: 'none', border: 'none' }}
        whileHover={{ color: '#A855F7' }}
        onClick={onBack}
      >
        ← BACK
      </motion.button>
    </motion.div>
  )
}

function BootLogs() {
  const logs = [
    '[ SYS ] 記憶コア接続 | MEMORY CORE INITIALIZED',
    '[ OK ]  neural cache restored',
    '[ OK ]  神経リンク確立 | NEURAL LINK ESTABLISHED',
    '[WARN]  unstable memory sector 0xAF12',
    '[ OK ]  holographic interface online',
  ]

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden md:block">
      <div className="glass rounded-sm p-3 max-w-[300px]">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 + i * 0.4, duration: 0.3 }}
            className="text-[9px] font-dot tracking-wide leading-relaxed"
            style={{
              color: log.startsWith('[WARN]')
                ? 'rgba(236, 72, 153, 0.5)'
                : log.startsWith('[ SYS ]')
                ? 'rgba(34, 211, 238, 0.5)'
                : 'rgba(168, 85, 247, 0.4)',
            }}
          >
            {log}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function MainMenu({ onStart, difficulty, onDifficultyChange, onShowScreen }) {
  const [showDifficulty, setShowDifficulty] = useState(false)

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
      <AnimatePresence mode="wait">
        {showDifficulty ? (
          <DifficultySelect
            key="difficulty"
            current={difficulty}
            onChange={(d) => {
              onDifficultyChange(d)
              setShowDifficulty(false)
            }}
            onBack={() => setShowDifficulty(false)}
          />
        ) : (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <NeonLogo />

            <MenuButton
              label="START GAME"
              jpLabel="ゲーム開始"
              icon="▶"
              onClick={() => onStart()}
              accent="purple"
            />
            <MenuButton
              label="DIFFICULTY"
              jpLabel="難易度"
              icon="⚙"
              onClick={() => setShowDifficulty(true)}
              accent="cyan"
            />
            <MenuButton
              label="SETTINGS"
              jpLabel="設定"
              icon="◆"
              onClick={() => onShowScreen('settings')}
              accent="pink"
            />
            <MenuButton
              label="CYBER STATS"
              jpLabel="統計"
              icon="📊"
              onClick={() => onShowScreen('stats')}
              accent="purple"
            />
            <MenuButton
              label="LEADERBOARD"
              jpLabel="リーダーボード"
              icon="🏆"
              onClick={() => onShowScreen('leaderboard')}
              accent="cyan"
            />

            <motion.p
              className="mt-8 text-[10px] font-orbitron text-cyber-purple/20 tracking-[0.4em]"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              SELECT PROTOCOL
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <BootLogs />
    </div>
  )
}
