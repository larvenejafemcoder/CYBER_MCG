import { motion } from 'framer-motion'

export default function SettingsModal({ onBack, soundEnabled, onSoundToggle, rainEnabled, onRainToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen px-4"
    >
      <div className="glass-strong rounded-sm p-8 max-w-sm w-full">
        <h2 className="text-2xl font-audiowide text-cyber-purple text-shadow-neon mb-6 text-center">
          SETTINGS
        </h2>

        <div className="space-y-4">
          <div className="glass rounded-sm p-4 flex items-center justify-between">
            <span className="font-rajdhani text-lg text-cyber-cyan">Sound FX</span>
            <motion.button
              className={`w-12 h-6 rounded-full relative cursor-pointer ${
                soundEnabled ? 'bg-cyber-purple/40' : 'bg-cyber-purple/10'
              }`}
              onClick={onSoundToggle}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 w-4 h-4 rounded-full"
                style={{
                  background: soundEnabled ? '#A855F7' : 'rgba(168,85,247,0.3)',
                  boxShadow: soundEnabled ? '0 0 8px rgba(168,85,247,0.5)' : 'none',
                }}
                animate={{ left: soundEnabled ? 'calc(100% - 20px)' : '4px' }}
              />
            </motion.button>
          </div>

          <div className="glass rounded-sm p-4 flex items-center justify-between">
            <span className="font-rajdhani text-lg text-cyber-cyan">Digital Rain</span>
            <motion.button
              className={`w-12 h-6 rounded-full relative cursor-pointer ${
                rainEnabled ? 'bg-cyber-purple/40' : 'bg-cyber-purple/10'
              }`}
              onClick={onRainToggle}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 w-4 h-4 rounded-full"
                style={{
                  background: rainEnabled ? '#A855F7' : 'rgba(168,85,247,0.3)',
                  boxShadow: rainEnabled ? '0 0 8px rgba(168,85,247,0.5)' : 'none',
                }}
                animate={{ left: rainEnabled ? 'calc(100% - 20px)' : '4px' }}
              />
            </motion.button>
          </div>
        </div>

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
