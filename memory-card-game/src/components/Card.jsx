import { motion } from 'framer-motion'

const cardTexts = ['記憶', '404', 'LOCKED', '迷路', '起動', '無効']

function CardFront() {
  const label = cardTexts[Math.floor(Math.random() * cardTexts.length)]

  return (
    <div
      className="card-front"
      style={{
        background: 'linear-gradient(135deg, #12061a, #1f0b2e, #05010a)',
        border: '2px solid #A855F7',
        boxShadow: '0 0 12px #A855F7, 0 0 30px #7C3AED',
        borderRadius: '20px',
      }}
    >
      <div className="flex flex-col items-center gap-2 select-none px-2">
        <span
          className="font-dot leading-none"
          style={{ fontSize: '28px', color: '#C084FC' }}
        >
          {label}
        </span>
        <div className="w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #22D3EE, transparent)', opacity: 0.4 }} />
        <small
          className="font-orbitron text-[9px]"
          style={{ color: '#22D3EE', letterSpacing: '3px' }}
        >
          MEMORY
        </small>
        <span
          className="absolute bottom-3 font-dot text-[7px]"
          style={{ color: 'rgba(168,85,247,0.25)', letterSpacing: '2px' }}
        >
          0xAF12
        </span>
      </div>
    </div>
  )
}

function CardBack({ src, name, isMatched }) {
  return (
    <div
      className="card-back"
      style={{
        transform: 'rotateY(180deg)',
        background: '#0B0613',
        border: isMatched ? '2px solid #A855F7' : '2px solid #C084FC',
        boxShadow: isMatched
          ? '0 0 20px #A855F7, 0 0 40px #7C3AED'
          : '0 0 20px #C084FC, 0 0 40px #7C3AED',
        borderRadius: '20px',
      }}
    >
      {src && (
        <img
          src={src}
          alt={name}
          className="pointer-events-none select-none"
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: isMatched
              ? 'brightness(1.15) drop-shadow(0 0 6px rgba(168,85,247,0.6))'
              : 'drop-shadow(0 0 4px rgba(168,85,247,0.3))',
            imageRendering: 'pixelated',
            borderRadius: '18px',
          }}
        />
      )}
    </div>
  )
}

function MatchParticles() {
  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2
    const distance = 25 + Math.random() * 40
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: Math.random() * 5 + 2,
      color: ['#A855F7', '#C084FC', '#F472B6', '#22D3EE', '#EC4899'][Math.floor(Math.random() * 5)],
    }
  })

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{ zIndex: 20 }}>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

function GlitchEffect() {
  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      style={{ zIndex: 20, borderRadius: '20px' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.4, 0, 0.25, 0] }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(236,72,153,0.2)' }} />
      <motion.div
        className="absolute w-full"
        style={{ height: '3px', background: 'rgba(236,72,153,0.5)' }}
        animate={{ top: ['30%', '60%', '20%', '70%', '40%'] }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="absolute w-full"
        style={{ height: '2px', background: 'rgba(34,211,238,0.4)' }}
        animate={{ top: ['50%', '30%', '70%', '40%', '60%'] }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        className="absolute w-full"
        style={{ height: '1px', background: 'rgba(244,114,182,0.3)' }}
        animate={{ top: ['40%', '50%', '30%', '60%', '45%'] }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}

export default function Card({ card, isFlipped, isMatched, onClick, matchEffectId, mismatchEffectId }) {
  const flipped = isFlipped || isMatched

  return (
    <motion.div
      className="card cursor-pointer group"
      onClick={flipped || isMatched ? undefined : onClick}
      whileHover={!flipped ? { translateY: -5 } : {}}
      layout
    >
      {!flipped && (
        <div
          className="absolute -inset-[3px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ zIndex: 10, mixBlendMode: 'screen' }}
        >
          <div
            className="absolute inset-0"
            style={{
              border: '2px solid rgba(236,72,153,0.3)',
              transform: 'translate(-1px, 0)',
              filter: 'blur(0.5px)',
              borderRadius: '22px',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              border: '2px solid rgba(34,211,238,0.3)',
              transform: 'translate(1px, 0)',
              filter: 'blur(0.5px)',
              borderRadius: '22px',
            }}
          />
        </div>
      )}

      <div className={`card-inner ${isFlipped || isMatched ? 'flipped' : ''}`}>
        <CardFront />
        <CardBack src={card.symbol.src} name={card.symbol.name} isMatched={isMatched} />
      </div>

      {matchEffectId && isFlipped && <MatchParticles />}
      {mismatchEffectId && isFlipped && <GlitchEffect />}

      {isMatched && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 20, borderRadius: '20px' }}
          animate={{
            boxShadow: [
              '0 0 10px rgba(168,85,247,0.2)',
              '0 0 30px rgba(168,85,247,0.5)',
              '0 0 10px rgba(168,85,247,0.2)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.div>
  )
}
