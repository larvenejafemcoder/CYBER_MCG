import { useState, useCallback, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import MainMenu from './components/MainMenu'
import GameBoard from './components/GameBoard'
import HUD from './components/HUD'
import SettingsModal from './components/SettingsModal'
import CyberStats from './components/CyberStats'
import Leaderboard from './components/Leaderboard'
import useGameLogic from './hooks/useGameLogic'
import useTimer from './hooks/useTimer'
import useSound from './hooks/useSound'

const bootLogs = [
  { text: '[ SYS ] 記憶コア接続中...', delay: 0 },
  { text: '[ OK ]  MEMORY CORE INITIALIZED', delay: 600 },
  { text: '[ SYS ]  holographic interface loading', delay: 1200 },
  { text: '[ OK ]  NEURAL LINK ESTABLISHED', delay: 1800 },
  { text: '[ SYS ]  神経網同期 | SYNAPSE SYNC', delay: 2400 },
  { text: '[ OK ]  cyber terminal v2.0 ready', delay: 3000 },
]

function BootSequence({ onComplete }) {
  const [visibleLogs, setVisibleLogs] = useState([])

  useEffect(() => {
    const timers = bootLogs.map((log) =>
      setTimeout(() => {
        setVisibleLogs((prev) => [...prev, log.text])
      }, log.delay)
    )

    const completeTimer = setTimeout(() => {
      onComplete()
    }, 3600)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(completeTimer)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-cyber-black">
      <div className="max-w-md w-full px-6">
        <div className="glass rounded-sm p-6">
          <div className="text-[10px] font-dot text-cyber-cyan/50 tracking-wider mb-4">
            N∆ON BIOS v2.0.4 — 初期化中...
          </div>
          <div className="space-y-2">
            {visibleLogs.map((log, i) => (
              <div
                key={i}
                className="text-[11px] font-dot tracking-wide animate-blink"
                style={{
                  color: log.startsWith('[WARN]')
                    ? 'rgba(236, 72, 153, 0.7)'
                    : log.startsWith('[ SYS ]')
                    ? 'rgba(34, 211, 238, 0.7)'
                    : 'rgba(168, 85, 247, 0.7)',
                }}
              >
                {log}
              </div>
            ))}
          </div>
          {visibleLogs.length === bootLogs.length && (
            <div className="mt-4 text-[10px] font-dot text-cyber-purple/40 animate-blink">
              _SYSTEM_READY_
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function IdleTerminal() {
  const [line, setLine] = useState('')
  const idleMessages = [
    '[sys]  idle — 待機中',
    '[sys]  neural scan: active',
    '[sys]  記憶セクタ健全',
    '[sys]  waiting for operator',
    '[sys]  hologram standby',
    '[sys]  no threats detected',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      const msg = idleMessages[Math.floor(Math.random() * idleMessages.length)]
      setLine(`<span style="color:rgba(34,211,238,0.3)">${msg}</span>`)
      setTimeout(() => setLine(''), 3500)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  if (!line) return null

  return (
    <div
      className="fixed bottom-20 right-4 z-30 text-[9px] font-dot pointer-events-none"
      dangerouslySetInnerHTML={{ __html: line }}
    />
  )
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [screen, setScreen] = useState('menu')
  const [difficulty, setDifficulty] = useState('medium')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [rainEnabled, setRainEnabled] = useState(false)

  const {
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
  } = useGameLogic(difficulty)

  const timer = useTimer()
  const sound = useSound()

  const startGame = useCallback(() => {
    initGame()
    timer.reset()
    timer.start()
    setScreen('game')
  }, [initGame, timer])

  const handleCardFlip = useCallback((index) => {
    if (gameOver) return

    if (flipped.length === 0) {
      sound.playFlip()
    } else if (flipped.length === 1) {
      const firstCard = cards[flipped[0]]
      const secondCard = cards[index]
      if (firstCard && secondCard && firstCard.symbol.id === secondCard.symbol.id) {
        sound.playMatch()
      } else {
        sound.playMismatch()
      }
    }

    handleFlip(index)
  }, [flipped, cards, sound, handleFlip, gameOver])

  useEffect(() => {
    if (gameOver) {
      timer.stop()

      sound.playVictory()

      const finalScore = score
      const finalTime = timer.seconds

      try {
        const saved = localStorage.getItem('cyber_memory_stats')
        const stats = saved ? JSON.parse(saved) : null
        const newStats = {
          gamesPlayed: (stats?.gamesPlayed || 0) + 1,
          totalScore: (stats?.totalScore || 0) + finalScore,
          bestScore: Math.max(stats?.bestScore || 0, finalScore),
          bestTime: stats?.bestTime ? Math.min(stats.bestTime, finalTime) : finalTime,
          totalMatches: (stats?.totalMatches || 0) + matched.length / 2,
          totalMoves: (stats?.totalMoves || 0) + moves,
        }
        localStorage.setItem('cyber_memory_stats', JSON.stringify(newStats))
      } catch {}

      try {
        const saved = localStorage.getItem('cyber_memory_leaderboard')
        const scores = saved ? JSON.parse(saved) : []
        scores.push({
          score: finalScore,
          time: finalTime,
          timeDisplay: timer.format(finalTime),
          moves,
          difficulty,
          date: Date.now(),
        })
        scores.sort((a, b) => b.score - a.score)
        localStorage.setItem('cyber_memory_leaderboard', JSON.stringify(scores.slice(0, 50)))
      } catch {}
    }
  }, [gameOver])

  const restartGame = useCallback(() => {
    initGame()
    timer.reset()
    timer.start()
  }, [initGame, timer])

  const goToMenu = useCallback(() => {
    timer.stop()
    timer.reset()
    setScreen('menu')
  }, [timer])

  return (
    <div className="relative w-full h-full overflow-hidden bg-cyber-black">
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}

      <Background rain={rainEnabled} />

      {screen === 'game' && (
        <HUD
          score={score}
          moves={moves}
          combo={combo}
          bestCombo={bestCombo}
          time={timer.seconds}
          timerFormat={timer.format}
        />
      )}

      <AnimatePresence mode="wait">
        {booted && screen === 'menu' && (
          <MainMenu
            key="menu"
            onStart={startGame}
            difficulty={difficulty}
            onDifficultyChange={setDifficulty}
            onShowScreen={setScreen}
          />
        )}
        {screen === 'game' && (
          <GameBoard
            key="game"
            cards={cards}
            flipped={flipped}
            matched={matched}
            matchEffectId={matchEffectId}
            mismatchEffectId={mismatchEffectId}
            handleFlip={handleCardFlip}
            difficulty={difficulty}
            gameOver={gameOver}
            score={score}
            moves={moves}
            time={timer.seconds}
            timerFormat={timer.format}
            onRestart={restartGame}
            onMenu={goToMenu}
            hasCore={hasCore}
          />
        )}
        {screen === 'settings' && (
          <SettingsModal
            key="settings"
            onBack={() => setScreen('menu')}
            soundEnabled={soundEnabled}
            onSoundToggle={() => {
              setSoundEnabled(e => !e)
              sound.setEnabled(!soundEnabled)
            }}
            rainEnabled={rainEnabled}
            onRainToggle={() => setRainEnabled(e => !e)}
          />
        )}
        {screen === 'stats' && (
          <CyberStats
            key="stats"
            onBack={() => setScreen('menu')}
          />
        )}
        {screen === 'leaderboard' && (
          <Leaderboard
            key="leaderboard"
            onBack={() => setScreen('menu')}
          />
        )}
      </AnimatePresence>

      {booted && <IdleTerminal />}
    </div>
  )
}
