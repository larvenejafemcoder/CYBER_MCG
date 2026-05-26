import { useState, useCallback, useRef, useEffect } from 'react'
import symbols from '../data/symbols'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateCards(pairs, hasCore = false) {
  const maxPairs = Math.min(pairs, symbols.length)
  const selected = shuffleArray(symbols).slice(0, maxPairs)
  const cards = []
  selected.forEach((sym, i) => {
    cards.push({ id: i * 2, symbol: sym, matched: false })
    cards.push({ id: i * 2 + 1, symbol: sym, matched: false })
  })
  return shuffleArray(cards).map((card, i) => ({ ...card, index: i }))
}

export default function useGameLogic(difficulty) {
  const pairCounts = { easy: 6, medium: 10, hard: 15 }
  const pairCount = difficulty === 'core' ? 40 : (pairCounts[difficulty] || 10)
  const hasCore = difficulty === 'core'

  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [matchEffectId, setMatchEffectId] = useState(null)
  const [mismatchEffectId, setMismatchEffectId] = useState(null)
  const lockRef = useRef(false)

  const initGame = useCallback(() => {
    const totalCards = pairCount * 2
    setCards(generateCards(pairCount, hasCore))
    setFlipped([])
    setMatched([])
    setScore(0)
    setMoves(0)
    setCombo(0)
    setBestCombo(0)
    setGameOver(false)
    setMatchEffectId(null)
    setMismatchEffectId(null)
    lockRef.current = false
  }, [pairCount, hasCore])

  useEffect(() => {
    initGame()
  }, [initGame])

  const handleFlip = useCallback((index) => {
    if (lockRef.current) return
    if (flipped.includes(index)) return
    if (matched.includes(index)) return
    if (flipped.length >= 2) return

    const newFlipped = [...flipped, index]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      lockRef.current = true
      setMoves(m => m + 1)
      const [first, second] = newFlipped
      const cardA = cards[first]
      const cardB = cards[second]

      if (cardA && cardB && cardA.symbol.id === cardB.symbol.id) {
        setMatchEffectId(Date.now())
        setTimeout(() => {
          setMatched(m => {
            const next = [...m, first, second]
            if (next.length === cards.length) {
              setGameOver(true)
            }
            return next
          })
          setCombo(c => {
            const newCombo = c + 1
            setBestCombo(bc => Math.max(bc, newCombo))
            setScore(s => s + 100 * (1 + newCombo * 0.5))
            return newCombo
          })
          setFlipped([])
          lockRef.current = false
          setMatchEffectId(null)
        }, 600)
      } else {
        setMismatchEffectId(Date.now())
        setTimeout(() => {
          setFlipped([])
          setCombo(0)
          lockRef.current = false
          setMismatchEffectId(null)
        }, 900)
      }
    }
  }, [flipped, matched, cards])

  return {
    cards,
    flipped,
    matched,
    score,
    moves,
    combo,
    bestCombo,
    gameOver,
    matchEffectId,
    mismatchEffectId,
    handleFlip,
    initGame,
    hasCore,
  }
}
