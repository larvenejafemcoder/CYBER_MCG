import { motion } from 'framer-motion'

export default function CoreTile() {
  return (
    <div className="core-tile select-none">
      <div className="flex flex-col items-center justify-center gap-2">
        <motion.div
          className="font-dot text-2xl md:text-3xl leading-none"
          style={{ color: '#C084FC', textShadow: '0 0 15px rgba(168,85,247,0.6)' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          記憶中枢
        </motion.div>

        <div className="w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #22D3EE, transparent)', opacity: 0.5 }} />

        <motion.div
          className="font-orbitron text-[8px] tracking-[0.25em]"
          style={{ color: 'rgba(34, 211, 238, 0.6)' }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          MEMORY CORE
        </motion.div>

        <motion.div
          className="absolute w-16 h-16 rounded-full pointer-events-none"
          style={{
            border: '1px solid rgba(168,85,247,0.15)',
            boxShadow: '0 0 20px rgba(168,85,247,0.1)',
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />

        <motion.div
          className="absolute w-24 h-24 rounded-full pointer-events-none"
          style={{
            border: '1px solid rgba(34,211,238,0.08)',
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
        />

        <motion.div
          className="absolute inset-0 rounded-[20px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.08), transparent 70%)',
          }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </div>
  )
}
