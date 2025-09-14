"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy } from "lucide-react"
import { useEffect, useCallback } from "react"

export default function GameResultsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const score = searchParams.get("score")
  const total = searchParams.get("total")

  // Sound effect for game complete
  const playSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime)
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1)
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2)
    oscillator.frequency.setValueAtTime(1046.5, audioContext.currentTime + 0.3)
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.8)
  }, [])

  useEffect(() => {
    // Play game complete sound when results page loads
    playSound()
  }, [playSound])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 flex items-center justify-center">
      <Card className="text-center p-8 max-w-md border-2 border-purple-200">
        <CardContent className="space-y-6">
          <Trophy className="text-yellow-500 mx-auto" size={64} />
          <h2 className="text-4xl font-bold text-purple-600">Great Job!</h2>
          <p className="text-2xl text-gray-700">
            You scored {score} out of {total}!
          </p>
          <div className="flex flex-col gap-4">
            <Button
              onClick={() => router.push("/games")}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg text-lg transform hover:scale-105 transition-all duration-200"
            >
              Play Again
            </Button>
            <Button
              onClick={() => router.push("/")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg text-lg transform hover:scale-105 transition-all duration-200"
            >
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
