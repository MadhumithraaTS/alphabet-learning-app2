"use client"

import { useCallback } from "react"
import { alphabetData } from "@/lib/alphabet-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Volume2, Gamepad2, Heart } from "lucide-react" 
import { AlphabetFact } from "@/components/AlphabetFact"  

export default function AlphabetLearningApp() {
  const router = useRouter()

  
  const speakText = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8 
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

  
  const playSound = useCallback((type: string) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    switch (type) {
      case "click":
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.1)
        break
    }
  }, [])

  const handleLetterClick = (letter: string) => {
    playSound("click")
    speakText(letter)
    router.push(`/letter/${letter.toLowerCase()}`)
  }

  const playAlphabetSong = () => {
    playSound("click")
    speakText("A B C D E F G H I J K L M N O P Q R S T U V W X Y Z")
  }

  const startGame = () => {
    playSound("click")
    router.push("/games")
  }

  const goToGoodHabits = () => {
    playSound("click")
    router.push("/good-habits")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-full mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-purple-600 mb-4 flex items-center justify-center gap-3">
            🎓 Learn the Alphabet!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Click on any letter to explore words, sounds, and fun facts!
          </p>

          {/* Control buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              onClick={playAlphabetSong}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg text-base flex items-center gap-2 transform hover:scale-105 transition-all duration-200 shadow-md"
            >
              <Volume2 size={20} />
              Play Alphabet Song
            </Button>
            <Button
              onClick={startGame}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg text-base flex items-center gap-2 transform hover:scale-105 transition-all duration-200 shadow-md"
            >
              <Gamepad2 size={20} />
              Play Games!
            </Button>
            <Button
              onClick={goToGoodHabits}
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg text-base flex items-center gap-2 transform hover:scale-105 transition-all duration-200 shadow-md"
            >
              <Heart size={20} />
              Good Habits
            </Button>
          </div>
        </div>

    
        <div className="grid grid-cols-5 gap-6 mb-8 max-w-6xl mx-auto">
          {alphabetData.map((letterData) => (
            <Card
              key={letterData.letter}
              className={cn(
                "cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl",
                "bg-gradient-to-br from-white to-purple-50 hover:from-purple-100 hover:to-pink-100",
                "hover:border-purple-300 border-3",
                "aspect-square flex items-center justify-center",
                "min-h-[120px] md:min-h-[150px] lg:min-h-[180px]", 
              )}
              onClick={() => handleLetterClick(letterData.letter)}
            >
              <CardContent className="p-6 md:p-8 text-center flex items-center justify-center w-full h-full">
                <div className="text-5xl md:text-7xl lg:text-8xl font-bold text-purple-600">{letterData.letter}</div>
              </CardContent>
            </Card>
          ))}
        </div>

                {/* Instructions */}
        <div className="text-center max-w-4xl mx-auto">
          <Card className="bg-blue-50 border-blue-200 border-2">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">How to Play:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-700">
                <div className="flex items-center gap-3 text-lg">
                  <span className="text-2xl">🔤</span>
                  <span>Click any letter to explore it</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <span className="text-2xl">🔊</span>
                  <span>Listen to words and pronunciations</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <span className="text-2xl">🎮</span>
                  <span>Play games to test your learning!</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <AlphabetFact/>
        </div>
      </div>
    </div>
  )
}

