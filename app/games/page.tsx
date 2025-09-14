"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { alphabetData } from "@/lib/alphabet-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react" // Removed Sparkles import

interface GameQuestion {
  icon: string
  correctAnswer: string
  options: string[]
  letter: string
}

interface GameState {
  currentQuestion: number
  score: number
  showAnswer: boolean
  selectedAnswer: string
  questions: GameQuestion[]
}

export default function GamesPage() {
  const router = useRouter()
  const [gameState, setGameState] = useState<GameState>({
    currentQuestion: 0,
    score: 0,
    showAnswer: false,
    selectedAnswer: "",
    questions: [],
  })
  const [showConfetti, setShowConfetti] = useState(false)
  const [gameEnded, setGameEnded] = useState(false) // New state to manage game end

  // Text-to-speech function
  const speakText = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1.2
      utterance.pitch = 1.1
      utterance.volume = 1

      const voices = window.speechSynthesis.getVoices()
      const femaleVoice = voices.find(
        (voice) =>
          voice.name.toLowerCase().includes("female") ||
          voice.name.toLowerCase().includes("woman") ||
          voice.name.toLowerCase().includes("zira") ||
          voice.name.toLowerCase().includes("susan") ||
          voice.name.toLowerCase().includes("samantha") ||
          (voice as any).gender === "female",
      )

      if (femaleVoice) {
        utterance.voice = femaleVoice
      }

      window.speechSynthesis.speak(utterance)
    }
  }, [])

  // Sound effects
  const playSound = useCallback((type: string) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    switch (type) {
      case "correct":
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime)
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1)
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2)
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.5)
        break
      case "incorrect":
        oscillator.frequency.setValueAtTime(220, audioContext.currentTime)
        oscillator.frequency.setValueAtTime(196, audioContext.currentTime + 0.2)
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.4)
        break
      case "gameComplete":
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime)
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1)
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2)
        oscillator.frequency.setValueAtTime(1046.5, audioContext.currentTime + 0.3)
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.8)
        break
    }
  }, [])

  // Generate game questions
  const generateGameQuestions = useCallback((): GameQuestion[] => {
    const questions: GameQuestion[] = []

    for (let i = 0; i < 5; i++) {
      const correctLetterData = alphabetData[Math.floor(Math.random() * alphabetData.length)]
      const correctWord = correctLetterData.items[0].word
      const wrongOptions: string[] = []

      // Generate 3 wrong options
      while (wrongOptions.length < 3) {
        const randomLetterData = alphabetData[Math.floor(Math.random() * alphabetData.length)]
        const randomWord = randomLetterData.items[0].word
        if (randomWord !== correctWord && !wrongOptions.includes(randomWord)) {
          wrongOptions.push(randomWord)
        }
      }

      const allOptions = [correctWord, ...wrongOptions].sort(() => Math.random() - 0.5)

      questions.push({
        icon: correctLetterData.items[0].emoji,
        correctAnswer: correctWord,
        options: allOptions,
        letter: correctLetterData.letter,
      })
    }

    return questions
  }, [])

  // Initialize game
  useEffect(() => {
    const questions = generateGameQuestions()
    setGameState((prev) => ({
      ...prev,
      questions,
      currentQuestion: 0,
      score: 0,
      showAnswer: false,
      selectedAnswer: "",
    }))
    setGameEnded(false) // Reset game ended state on initialization
  }, [generateGameQuestions])

  // Handle game answer
  const handleGameAnswer = (answer: string) => {
    const currentQ = gameState.questions[gameState.currentQuestion]
    const isCorrect = answer === currentQ.correctAnswer

    // Play sound effect
    playSound(isCorrect ? "correct" : "incorrect")

    // Show confetti for correct answers
    if (isCorrect) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }

    setGameState((prev) => ({
      ...prev,
      selectedAnswer: answer,
      showAnswer: true,
      score: isCorrect ? prev.score + 1 : prev.score,
    }))

    // Enhanced speech feedback
    if (isCorrect) {
      speakText("Hip hip hooray! That's right! Well done!")
    } else {
      speakText(`That's okay! The correct answer is ${currentQ.correctAnswer}. Keep trying!`)
    }

    // Move to next question or complete game
    setTimeout(() => {
      const nextQuestionIndex = gameState.currentQuestion + 1
      const totalQuestions = gameState.questions.length

      if (nextQuestionIndex >= totalQuestions) {
        // Game is complete, navigate to results page
        playSound("gameComplete")
        // Ensure the score is updated in state before navigating
        setGameState((prev) => {
          const finalScore = isCorrect ? prev.score + 1 : prev.score
          router.replace(`/games/results?score=${finalScore}&total=${totalQuestions}`)
          return { ...prev, score: finalScore } // Update score one last time before redirect
        })
        setGameEnded(true) // Mark game as ended to prevent further rendering
      } else {
        setGameState((prev) => ({
          ...prev,
          currentQuestion: prev.currentQuestion + 1,
          showAnswer: false,
          selectedAnswer: "",
        }))
      }
    }, 6000)
  }

  const currentQ = gameState.questions[gameState.currentQuestion]

  // If game has ended, return null or a loading state as we are redirecting
  if (gameEnded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-purple-600 mb-4">Loading Results...</h1>
        </Card>
      </div>
    )
  }

  if (!currentQ) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-purple-600 mb-4">Loading Game...</h1>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      {showConfetti && <ConfettiAnimation />}
      <div className="max-w-4xl mx-auto">
        {" "}
        {/* Reverted to max-w-4xl */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={() => router.push("/")}
            className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg transform hover:scale-105 transition-all duration-200"
          >
            <Home size={24} />
          </Button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-purple-600 flex items-center gap-2">Word Game</h1>
            <p className="text-lg text-gray-600">
              Question {gameState.currentQuestion + 1} of {gameState.questions.length}
            </p>
          </div>
          <div className="bg-cyan-500 text-white px-4 py-2 rounded-lg font-semibold text-lg">
            Score: {gameState.score}
          </div>
        </div>
        <Card className="text-center mb-8 p-12 border-2 border-purple-200">
          {" "}
          {/* Increased padding to p-12 */}
          <CardContent className="space-y-8">
            {" "}
            {/* Increased space-y to space-y-8 */}
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">What word does this picture represent?</h2>
            <div className="text-8xl">{currentQ.icon}</div>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentQ.options.map((option, index) => {
            let buttonClass = "bg-white hover:bg-purple-50 border-purple-200 text-gray-800 hover:border-purple-300"

            if (gameState.showAnswer) {
              if (option === currentQ.correctAnswer) {
                buttonClass = "bg-green-500 border-green-500 text-white"
              } else if (option === gameState.selectedAnswer && option !== currentQ.correctAnswer) {
                buttonClass = "bg-red-500 border-red-500 text-white"
              }
            }

            return (
              <Button
                key={option}
                onClick={() => !gameState.showAnswer && handleGameAnswer(option)}
                disabled={gameState.showAnswer}
                className={`
                  ${buttonClass}
                  font-semibold text-xl md:text-2xl
                  py-10 px-8 rounded-lg border-2
                  transform hover:scale-105 active:scale-95
                  transition-all duration-200 ease-in-out
                  shadow-md hover:shadow-lg
                  disabled:cursor-not-allowed
                  min-h-[120px]
                `}
              >
                {option}
              </Button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Confetti Component (moved outside to avoid re-declaration on every render)
const ConfettiAnimation = () => {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => i)
  const colors = [
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#f9ca24",
    "#f0932b",
    "#eb4d4b",
    "#6c5ce7",
    "#a29bfe",
    "#fd79a8",
    "#00b894",
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map((piece) => (
        <div
          key={piece}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10px",
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            width: `${Math.random() * 10 + 5}px`,
            height: `${Math.random() * 10 + 5}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "0%",
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${Math.random() * 2}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `confetti-fall ${Math.random() * 3 + 2}s ease-out forwards`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
