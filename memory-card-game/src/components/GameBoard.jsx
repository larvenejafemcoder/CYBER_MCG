import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Card from './Card'
import CoreTile from './CoreTile'

const gridConfigs = {
  easy: 'grid-cols-4 grid-rows-3',
  medium: 'grid-cols-5 grid-rows-4',
  hard: 'grid-cols-6 grid-rows-5',
  core: 'grid-cols-9',
}

function Shockwave() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center">
      <div className="shockwave w-[60vmin] h-[60vmin] rounded-full" />
    </div>
  )
}

function VictoryOverlay({ score, moves, time, timerFormat, onRestart, onMenu }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cyber-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-strong rounded-sm p-8 max-w-sm w-full mx-4 text-center"
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.h2
          className="text-3xl font-audiowide text-cyber-purple text-shadow-neon mb-1"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          MISSION COMPLETE
        </motion.h2>
        <p className="text-xs font-noto-jp text-cyber-purple/40 tracking-[0.3em] mb-3">
          記憶完全
        </p>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-cyber-purple to-transparent my-4" />
        <div className="space-y-2 font-rajdhani text-lg">
          <div className="flex justify-between text-cyber-cyan">
            <span>SCORE</span>
            <span className="font-orbitron">{score}</span>
          </div>
          <div className="flex justify-between text-cyber-purple/80">
            <span>TIME</span>
            <span className="font-orbitron">{timerFormat(time)}</span>
          </div>
          <div className="flex justify-between text-cyber-pink/80">
            <span>MOVES</span>
            <span className="font-orbitron">{moves}</span>
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-center">
          <motion.button
            className="px-6 py-2 font-orbitron text-sm tracking-wider rounded-sm cursor-pointer"
            style={{
              border: '1px solid rgba(168,85,247,0.4)',
              color: '#A855F7',
              background: 'rgba(168,85,247,0.1)',
            }}
            whileHover={{ background: 'rgba(168,85,247,0.2)', boxShadow: '0 0 20px rgba(168,85,247,0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
          >
            RETRY
          </motion.button>
          <motion.button
            className="px-6 py-2 font-orbitron text-sm tracking-wider rounded-sm cursor-pointer"
            style={{
              border: '1px solid rgba(34,211,238,0.4)',
              color: '#22D3EE',
              background: 'rgba(34,211,238,0.1)',
            }}
            whileHover={{ background: 'rgba(34,211,238,0.2)', boxShadow: '0 0 20px rgba(34,211,238,0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onMenu}
          >
            MENU
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function GameBoard({
  cards,
  flipped,
  matched,
  matchEffectId,
  mismatchEffectId,
  handleFlip,
  difficulty,
  gameOver,
  score,
  moves,
  time,
  timerFormat,
  onRestart,
  onMenu,
  hasCore,
}) {
  const gridClass = gridConfigs[difficulty] || gridConfigs.medium

  const coreIndex = useMemo(() => {
    if (!hasCore) return -1
    return 40
  }, [hasCore])

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pb-8">
      {gameOver && <Shockwave />}

      {difficulty === 'core' ? (
        <div className={`game-grid ${gridClass}`}>
          {cards.map((card, i) => (
            <Card
              key={card.id}
              card={card}
              isFlipped={flipped.includes(card.index)}
              isMatched={matched.includes(card.index)}
              onClick={() => handleFlip(card.index)}
              matchEffectId={matchEffectId}
              mismatchEffectId={mismatchEffectId}
            />
          ))}
          <CoreTile />
        </div>
      ) : (
        <div className={`grid ${gridClass} gap-2 md:gap-3 mt-24`}>
          <AnimatePresence>
            {cards.map((card) => (
              <Card
                key={card.id}
                card={card}
                isFlipped={flipped.includes(card.index)}
                isMatched={matched.includes(card.index)}
                onClick={() => handleFlip(card.index)}
                matchEffectId={matchEffectId}
                mismatchEffectId={mismatchEffectId}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {gameOver && (
          <VictoryOverlay
            score={score}
            moves={moves}
            time={time}
            timerFormat={timerFormat}
            onRestart={onRestart}
            onMenu={onMenu}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
