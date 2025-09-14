"use client"

import { useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { alphabetData } from "@/lib/alphabet-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Home } from "lucide-react" // Removed Lightbulb

export default function LetterPage() {
  const params = useParams()
  const router = useRouter()

  const currentLetter = (params.letter as string)?.toUpperCase()
  const letterData = alphabetData.find((item) => item.letter === currentLetter)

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
      case "click":
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.1)
        break
    }
  }, [])

  const handleWordClick = (word: string) => {
    playSound("click")
    speakText(word)
  }

  const handleLetterContainerClick = () => {
    playSound("click")
    speakText(currentLetter || "")
  }

  const navigateLetter = (direction: "prev" | "next") => {
    if (!currentLetter) return

    const currentIndex = alphabetData.findIndex((item) => item.letter === currentLetter)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : alphabetData.length - 1
    } else {
      newIndex = currentIndex < alphabetData.length - 1 ? currentIndex + 1 : 0
    }

    const newLetter = alphabetData[newIndex].letter.toLowerCase()
    router.push(`/letter/${newLetter}`)
  }

  if (!letterData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Letter Not Found</h1>
          <Button onClick={() => router.push("/")} className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => router.push("/")} className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateLetter("prev")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Letter {currentLetter}
            </Badge>
            <Button variant="outline" size="sm" onClick={() => navigateLetter("next")}>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Large Letter Display - Clickable */}
        <div className="text-center mb-8">
          <Button
            onClick={handleLetterContainerClick}
            className="bg-purple-600 hover:bg-purple-700 text-white text-9xl font-bold rounded-3xl w-40 h-40 flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            {currentLetter}
          </Button>
          <p className="text-gray-600 text-lg">Click the letter to hear it!</p>
        </div>

        {/* Words Grid with Sounds - Clickable */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Words that start with {currentLetter}:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {letterData.items.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-purple-300"
                onClick={() => handleWordClick(item.word)}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-6xl mb-4">{item.emoji}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{item.word}</h3>
                  <p className="text-gray-500 text-sm mt-2">Click to hear!</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Fun Fact Section - REMOVED */}

        {/* Navigation Footer */}
        <div className="mt-8 text-center">
          <div className="flex justify-center gap-4">
            <Button variant="outline" onClick={() => navigateLetter("prev")} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Previous Letter
            </Button>
            <Button variant="outline" onClick={() => navigateLetter("next")} className="flex items-center gap-2">
              Next Letter
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
