"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const DemoPage = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [tableItems, setTableItems] = useState({
    plate: false,
    fork: false,
    knife: false,
    spoon: false,
    napkin: false,
    glass: false,
  })

  const steps = [
    {
      title: "Step 1: Wash Your Hands",
      instruction: "Click on the soap to wash your hands before eating!",
      emoji: "🧼",
      action: "washHands",
    },
    {
      title: "Step 2: Set the Table",
      instruction: "Click on each item to place it on the table correctly",
      emoji: "🍽️",
      action: "setTable",
    },
    {
      title: "Step 3: Sit Properly",
      instruction: "Click on the chair to sit with good posture",
      emoji: "🪑",
      action: "sitProperly",
    },
    {
      title: "Step 4: Use Your Napkin",
      instruction: "Click on the napkin to place it on your lap",
      emoji: "🧻",
      action: "useNapkin",
    },
    {
      title: "Step 5: Practice Eating",
      instruction: "Click on the correct utensil for each food item",
      emoji: "🍴",
      action: "practiceEating",
    },
  ]

  const playSound = (type) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    if (type === "success") {
      oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime)
      oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1)
      oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2)
    } else if (type === "error") {
      oscillator.frequency.setValueAtTime(220, audioContext.currentTime)
      oscillator.frequency.setValueAtTime(196, audioContext.currentTime + 0.2)
    } else {
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    }

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.3)
  }

  const handleAction = (action, item = null) => {
    playSound("success")

    switch (action) {
      case "washHands":
        setFeedback("Great job! Clean hands are very important! 🧼✨")
        setScore((prev) => prev + 20)
        setTimeout(() => nextStep(), 2000)
        break

      case "setTable":
        if (item && !tableItems[item]) {
          setTableItems((prev) => ({ ...prev, [item]: true }))
          setFeedback(`Perfect! You placed the ${item} correctly! 👍`)
          setScore((prev) => prev + 10)

          // Check if all items are placed
          const updatedItems = { ...tableItems, [item]: true }
          const allPlaced = Object.values(updatedItems).every((placed) => placed)
          if (allPlaced) {
            setTimeout(() => nextStep(), 2000)
          }
        }
        break

      case "sitProperly":
        setFeedback("Excellent posture! Sitting up straight shows good manners! 🪑✨")
        setScore((prev) => prev + 20)
        setTimeout(() => nextStep(), 2000)
        break

      case "useNapkin":
        setFeedback("Well done! The napkin goes on your lap! 🧻👏")
        setScore((prev) => prev + 20)
        setTimeout(() => nextStep(), 2000)
        break

      case "practiceEating":
        setFeedback("Amazing! You know which utensil to use! 🍴⭐")
        setScore((prev) => prev + 30)
        setTimeout(() => {
          setFeedback("Congratulations! You completed all the table manner steps! 🎉")
        }, 2000)
        break

      default:
        break
    }
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
      setFeedback("")
    }
  }

  const resetDemo = () => {
    setCurrentStep(0)
    setScore(0)
    setFeedback("")
    setTableItems({
      plate: false,
      fork: false,
      knife: false,
      spoon: false,
      napkin: false,
      glass: false,
    })
  }

  const currentStepData = steps[currentStep]

  return (
    <div className="demo-container">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="container">
        <div className="header">
          <h1>🎮 Table Manners Demo</h1>
          <p>Practice good table manners step by step!</p>
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              padding: "10px 20px",
              borderRadius: "20px",
              display: "inline-block",
              marginTop: "10px",
            }}
          >
            Score: {score} points ⭐
          </div>
        </div>

        <div className="table-setting">
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <div className="emoji">{currentStepData.emoji}</div>
            <h2>{currentStepData.title}</h2>
            <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "20px" }}>{currentStepData.instruction}</p>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}></div>
            </div>
          </div>

          {/* Step 1: Wash Hands */}
          {currentStep === 0 && (
            <div style={{ textAlign: "center" }}>
              <div
                className="interactive-element"
                style={{
                  fontSize: "8rem",
                  margin: "20px",
                  padding: "20px",
                  borderRadius: "20px",
                  background: "linear-gradient(45deg, #74b9ff, #0984e3)",
                }}
                onClick={() => handleAction("washHands")}
              >
                🧼
              </div>
              <p>Click the soap to wash your hands!</p>
            </div>
          )}

          {/* Step 2: Set Table */}
          {currentStep === 1 && (
            <div>
              <div className="plate">{tableItems.plate ? "🍽️" : "Click to place plate"}</div>

              <div className="utensils">
                <div
                  className={`utensil interactive-element ${tableItems.fork ? "correct" : ""}`}
                  onClick={() => handleAction("setTable", "fork")}
                >
                  🍴
                </div>
                <div
                  className={`utensil interactive-element ${tableItems.knife ? "correct" : ""}`}
                  onClick={() => handleAction("setTable", "knife")}
                >
                  🔪
                </div>
                <div
                  className={`utensil interactive-element ${tableItems.spoon ? "correct" : ""}`}
                  onClick={() => handleAction("setTable", "spoon")}
                >
                  🥄
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-around", marginTop: "20px" }}>
                <div
                  className={`interactive-element ${tableItems.napkin ? "correct" : ""}`}
                  style={{ fontSize: "3rem", padding: "10px" }}
                  onClick={() => handleAction("setTable", "napkin")}
                >
                  🧻
                </div>
                <div
                  className={`interactive-element ${tableItems.glass ? "correct" : ""}`}
                  style={{ fontSize: "3rem", padding: "10px" }}
                  onClick={() => handleAction("setTable", "glass")}
                >
                  🥤
                </div>
              </div>

              <div
                className={`plate interactive-element ${tableItems.plate ? "correct" : ""}`}
                onClick={() => handleAction("setTable", "plate")}
                style={{ marginTop: "20px" }}
              >
                {tableItems.plate ? "✅ Plate Set!" : "Click to place plate"}
              </div>
            </div>
          )}

          {/* Step 3: Sit Properly */}
          {currentStep === 2 && (
            <div style={{ textAlign: "center" }}>
              <div
                className="interactive-element"
                style={{
                  fontSize: "8rem",
                  margin: "20px",
                  padding: "20px",
                  borderRadius: "20px",
                  background: "linear-gradient(45deg, #fdcb6e, #e17055)",
                }}
                onClick={() => handleAction("sitProperly")}
              >
                🪑
              </div>
              <p>Click the chair to sit with good posture!</p>
              <div style={{ marginTop: "20px", padding: "15px", background: "#f8f9fa", borderRadius: "10px" }}>
                <strong>Remember:</strong> Back straight, feet on floor! 📏
              </div>
            </div>
          )}

          {/* Step 4: Use Napkin */}
          {currentStep === 3 && (
            <div style={{ textAlign: "center" }}>
              <div
                className="interactive-element"
                style={{
                  fontSize: "8rem",
                  margin: "20px",
                  padding: "20px",
                  borderRadius: "20px",
                  background: "linear-gradient(45deg, #a29bfe, #6c5ce7)",
                }}
                onClick={() => handleAction("useNapkin")}
              >
                🧻
              </div>
              <p>Click the napkin to place it on your lap!</p>
              <div style={{ marginTop: "20px", padding: "15px", background: "#f8f9fa", borderRadius: "10px" }}>
                <strong>Tip:</strong> The napkin protects your clothes! 👕
              </div>
            </div>
          )}

          {/* Step 5: Practice Eating */}
          {currentStep === 4 && (
            <div style={{ textAlign: "center" }}>
              <h3>Which utensil would you use for spaghetti? 🍝</h3>
              <div className="utensils">
                <div className="utensil interactive-element" onClick={() => handleAction("practiceEating")}>
                  🍴
                </div>
                <div className="utensil interactive-element" onClick={() => playSound("error")}>
                  🔪
                </div>
                <div className="utensil interactive-element" onClick={() => playSound("error")}>
                  🥄
                </div>
              </div>
              <p>Click on the correct utensil!</p>
            </div>
          )}

          {feedback && <div className="achievement">{feedback}</div>}
        </div>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button className="nav-button" onClick={resetDemo}>
            🔄 Start Over
          </button>
          <button className="nav-button primary" onClick={() => navigate("/info")}>
            📚 Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default DemoPage
