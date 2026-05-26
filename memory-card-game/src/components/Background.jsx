import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const jpChars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ0123456789ABCDEF'
const kanji = '記憶神経接続虚無電脳信号暗号解析起動停止境界限界迷路回路網'
const hex = '0123456789ABCDEF'

function getRandomChar() {
  const source = Math.random() > 0.5 ? jpChars : kanji
  return source[Math.floor(Math.random() * source.length)]
}

function DigitalRainLayer({ depth, speed, opacity, blur, colorVariation }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const fontSize = depth === 'far' ? 28 : depth === 'near' ? 10 : 16
    const cols = Math.floor(canvas.width / (fontSize * 0.8))
    const drops = Array(cols).fill(1).map(() => Math.random() * 100)
    const colors = ['#A855F7', '#C084FC', '#7C3AED', '#22D3EE', '#F472B6', '#EC4899']
    const fadeAlpha = depth === 'far' ? 0.02 : depth === 'near' ? 0.12 : 0.06

    const draw = () => {
      ctx.fillStyle = `rgba(5, 1, 10, ${fadeAlpha})`
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < cols; i++) {
        const char = getRandomChar()
        const x = i * fontSize * 0.8 + fontSize * 0.2

        const color = colorVariation
          ? colors[Math.floor(Math.random() * colors.length)]
          : (depth === 'far' ? '#A855F7' : '#C084FC')

        const alpha = depth === 'far' ? 0.15 : depth === 'near' ? 0.5 : 0.35

        ctx.shadowColor = color
        ctx.shadowBlur = blur || 8
        ctx.fillStyle = color
        ctx.globalAlpha = alpha
        ctx.font = `${depth === 'far' ? 'bold ' : ''}${fontSize}px ${depth === 'far' ? 'DotGothic16' : 'monospace'}`

        const y = drops[i] * fontSize
        ctx.fillText(char, x, y)

        if (depth === 'far') {
          ctx.fillStyle = '#F472B6'
          ctx.globalAlpha = 0.05
          ctx.fillText(char, x - 2, y - 2)
          ctx.fillStyle = '#22D3EE'
          ctx.globalAlpha = 0.05
          ctx.fillText(char, x + 2, y + 2)
        }

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += speed || 0.5
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ opacity, zIndex: depth === 'far' ? 0 : depth === 'near' ? 3 : 1 }}
    />
  )
}

function Particle({ index }) {
  const x = Math.random() * 100
  const y = Math.random() * 100
  const size = Math.random() * 3 + 1
  const duration = Math.random() * 20 + 15
  const delay = Math.random() * -20

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: `rgba(168, 85, 247, ${Math.random() * 0.4 + 0.1})`,
        boxShadow: `0 0 ${size * 2}px rgba(168, 85, 247, 0.3)`,
      }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.8, 0.2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'linear',
      }}
    />
  )
}

export default function Background({ rain = false }) {
  const particles = Array.from({ length: 15 }, (_, i) => i)

  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-b from-[#05010A] via-[#0a0215] to-[#05010A] z-[-2]" />
      <div className="grid-bg z-[-1]" />
      <div
        className="fixed inset-0 pointer-events-none z-[0]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(236,72,153,0.04) 0%, transparent 50%), radial-gradient(ellipse at 80% 60%, rgba(34,211,238,0.03) 0%, transparent 50%)',
        }}
      />

      {rain && (
        <>
          <DigitalRainLayer depth="far" speed={0.3} opacity={0.25} blur={18} colorVariation={false} />
          <DigitalRainLayer depth="medium" speed={0.6} opacity={0.35} blur={10} colorVariation={true} />
          <DigitalRainLayer depth="near" speed={1.2} opacity={0.2} blur={4} colorVariation={true} />
        </>
      )}

      {particles.map(i => (
        <Particle key={`p-${i}`} index={i} />
      ))}

      <div className="scanline" />
    </>
  )
}
