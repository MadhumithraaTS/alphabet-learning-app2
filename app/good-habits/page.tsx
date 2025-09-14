"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"


const GoodHabitsApp = () => {
  const [currentPage, setCurrentPage] = useState("home")
  const [score, setScore] = useState(0)
  const [currentTip, setCurrentTip] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [tableItems, setTableItems] = useState({
    plate: false,
    fork: false,
    knife: false,
    spoon: false,
    napkin: false,
    glass: false,
  })

  const tableMannersTips = [
    {
      title: "Wash Your Hands",
      emoji: "🧼",
      description:
        "Always wash your hands with soap and water before sitting down to eat. This keeps germs away from your food!",
      tip: "Sing 'Happy Birthday' twice while washing to make sure you wash long enough.",
    },
    {
      title: "Sit Up Straight",
      emoji: "🪑",
      description: "Keep your back straight and feet flat on the floor. Don't slouch or lean back in your chair.",
      tip: "Imagine a string pulling you up from the top of your head!",
    },
    {
      title: "Use Your Napkin",
      emoji: "🧻",
      description: "Place your napkin on your lap as soon as you sit down. Use it to wipe your mouth, not your hands!",
      tip: "If you need to leave the table, place your napkin on your chair.",
    },
    {
      title: "Wait for Everyone",
      emoji: "⏰",
      description: "Don't start eating until everyone has their food and someone says it's okay to begin.",
      tip: "This shows respect for others and makes mealtime more enjoyable for everyone.",
    },
    {
      title: "Use Utensils Properly",
      emoji: "🍴",
      description: "Hold your fork in your left hand and knife in your right. Cut one bite at a time.",
      tip: "The fork tines should point down when cutting, up when eating.",
    },
    {
      title: "Chew with Your Mouth Closed",
      emoji: "😋",
      description: "Keep your mouth closed while chewing and don't talk with food in your mouth.",
      tip: "Take smaller bites so you can chew and swallow before speaking.",
    },
    {
      title: "Say Please and Thank You",
      emoji: "🙏",
      description: "Always say 'please' when asking for something and 'thank you' when someone helps you.",
      tip: "Good manners make everyone feel happy and respected!",
    },
    {
      title: "Stay at the Table",
      emoji: "🍽️",
      description: "Don't get up and walk around during the meal. Stay seated until everyone is finished.",
      tip: "Ask 'May I be excused?' before leaving the table.",
    },
  ]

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
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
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

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1.1
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleNavigation = (page) => {
    playSound("click")
    setCurrentPage(page)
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

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tableMannersTips.length)
  }

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + tableMannersTips.length) % tableMannersTips.length)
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

  // HomePage Component
  const HomePage = () => (
    <div
      style={{
        minHeight: "100vh",
        background: "white", 
        padding: "32px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div
            style={{
              fontSize: "4rem",
              marginBottom: "16px",
              color: "oklch(0.627 0.265 303.9)", 
            }}
          >
            🍽️
          </div>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "800",
              marginBottom: "16px",
              color: "#1e293b",
              letterSpacing: "-0.025em",
            }}
          >
            Good Table Manners
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#64748b",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.6",
            }}
          >
            Learn how to be polite and proper at the dinner table with our interactive lessons!
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "32px",
            marginBottom: "64px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "40px",
              textAlign: "center",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "2px solid oklch(0.627 0.265 303.9)", 
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow =
                "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            <div
              style={{
                fontSize: "4rem",
                marginBottom: "24px",
                background: "oklch(0.627 0.265 303.9)", 
                borderRadius: "20px",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                color: "white",
              }}
            >
              📚
            </div>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                marginBottom: "16px",
                color: "#1e293b",
              }}
            >
              Learn About Table Manners
            </h2>
            <p
              style={{
                color: "#64748b",
                lineHeight: "1.6",
                marginBottom: "32px",
                fontSize: "1rem",
              }}
            >
              Discover why good table manners are important and how they help us be respectful to others.
            </p>
            <button
              onClick={() => handleNavigation("info")}
              style={{
                background: "oklch(0.627 0.265 303.9)", // Using primary color
                color: "white",
                border: "none",
                padding: "16px 32px",
                fontSize: "1rem",
                fontWeight: "600",
                borderRadius: "12px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px 0 rgba(139, 92, 246, 0.39)",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(139, 92, 246, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(139, 92, 246, 0.39)"
              }}
            >
              Learn More
            </button>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "40px",
              textAlign: "center",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "2px solid #10b981", // Green border for secondary card
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow =
                "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            <div
              style={{
                fontSize: "4rem",
                marginBottom: "24px",
                background: "#10b981", // Green accent color
                borderRadius: "20px",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                color: "white",
              }}
            >
              🎮
            </div>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                marginBottom: "16px",
                color: "#1e293b",
              }}
            >
              Interactive Demo
            </h2>
            <p
              style={{
                color: "#64748b",
                lineHeight: "1.6",
                marginBottom: "32px",
                fontSize: "1rem",
              }}
            >
              Practice setting the table and learn proper dining etiquette through fun interactive activities!
            </p>
            <button
              onClick={() => handleNavigation("demo")}
              style={{
                background: "#10b981", // Green accent color
                color: "white",
                border: "none",
                padding: "16px 32px",
                fontSize: "1rem",
                fontWeight: "600",
                borderRadius: "12px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px 0 rgba(16, 185, 129, 0.39)",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(16, 185, 129, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(16, 185, 129, 0.39)"
              }}
            >
              Start Demo
            </button>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "48px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            border: "1px solid #f1f5f9",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2
              style={{
                fontSize: "2.25rem",
                fontWeight: "800",
                color: "oklch(0.627 0.265 303.9)", // Using primary color for heading
                marginBottom: "16px",
              }}
            >
              🌟 What You'll Learn
            </h2>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#64748b",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Master the essential skills for dining with confidence and respect
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "32px",
              overflowX: "auto",
              paddingBottom: "8px",
            }}
          >
            {[
              {
                emoji: "🍴",
                title: "Proper Utensil Use",
                desc: "Learn which fork, knife, and spoon to use for different foods",
              },
              {
                emoji: "🪑",
                title: "Sitting Properly",
                desc: "How to sit up straight and keep your feet on the floor",
              },
              { emoji: "🗣️", title: "Polite Conversation", desc: "What to talk about and how to be a good listener" },
              { emoji: "🧼", title: "Cleanliness", desc: "Washing hands before eating and using napkins properly" },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  textAlign: "center",
                  padding: "32px 24px",
                  background: "#f8fafc",
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "16px",
                    background: "oklch(0.627 0.265 303.9)",
                    borderRadius: "16px",
                    width: "64px",
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                    color: "white",
                  }}
                >
                  {item.emoji}
                </div>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "700",
                    marginBottom: "12px",
                    color: "#1e293b",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "#64748b",
                    lineHeight: "1.6",
                    fontSize: "0.95rem",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // InfoPage Component
  const InfoPage = () => {
    const currentTipData = tableMannersTips[currentTip]

    return (
      <div
        style={{
          minHeight: "100vh",
          background: "white", // Changed from gradient to white background
          padding: "32px 20px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <button
            onClick={() => handleNavigation("home")}
            style={{
              position: "fixed",
              top: "24px",
              left: "24px",
              background: "white",
              color: "#1e293b",
              border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
              padding: "12px 24px",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontWeight: "600",
              fontSize: "0.95rem",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "oklch(0.627 0.265 303.9)"
              e.currentTarget.style.color = "white"
              e.currentTarget.style.transform = "translateY(-2px)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "white"
              e.currentTarget.style.color = "#1e293b"
              e.currentTarget.style.transform = "translateY(0)"
            }}
          >
            ← Back to Home
          </button>

          <div style={{ textAlign: "center", marginBottom: "48px", paddingTop: "40px" }}>
            <div
              style={{
                fontSize: "4rem",
                marginBottom: "16px",
                color: "oklch(0.627 0.265 303.9)", // Using primary color
              }}
            >
              📖
            </div>
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "800",
                marginBottom: "16px",
                color: "#1e293b",
                letterSpacing: "-0.025em",
              }}
            >
              Table Manners Guide
            </h1>
            <p
              style={{
                fontSize: "1.25rem",
                color: "#64748b",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Learn the important rules for eating politely with others
            </p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "32px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "24px",
                  background: "oklch(0.627 0.265 303.9)", // Using primary color
                  borderRadius: "24px",
                  width: "120px",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                  color: "white",
                }}
              >
                {currentTipData.emoji}
              </div>
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  marginBottom: "24px",
                  color: "#1e293b",
                }}
              >
                {currentTipData.title}
              </h2>

              <div
                style={{
                  background: "#f1f5f9",
                  borderRadius: "12px",
                  height: "8px",
                  margin: "32px 0",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    background: "oklch(0.627 0.265 303.9)", // Using primary color for progress
                    height: "100%",
                    width: `${((currentTip + 1) / tableMannersTips.length) * 100}%`,
                    transition: "width 0.5s ease",
                    borderRadius: "12px",
                  }}
                ></div>
              </div>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "1rem",
                  fontWeight: "600",
                }}
              >
                Tip {currentTip + 1} of {tableMannersTips.length}
              </p>
            </div>

            <div
              style={{
                background: "#f8fafc",
                borderRadius: "14px",
                padding: "18px",
                marginBottom: "18px",
                border: "1px solid #e2e8f0",
              }}
            >
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: "1.5",
                  marginBottom: "16px",
                  color: "#374151",
                }}
              >
                {currentTipData.description}
              </p>
              <div
                style={{
                  background: "white",
                  padding: "12px",
                  borderRadius: "8px",
                  borderLeft: "4px solid oklch(0.627 0.265 303.9)", // Purple accent
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ fontSize: "1.25rem" }}>💡</span>
                  <strong style={{ color: "#1e293b", fontSize: "1.1rem" }}>Pro Tip:</strong>
                </div>
                <p style={{ color: "#4b5563", lineHeight: "1.6" }}>{currentTipData.tip}</p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={prevTip}
                style={{
                  background: "#6b7280", // Gray for navigation buttons
                  color: "white",
                  border: "none",
                  padding: "16px 32px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 14px 0 rgba(107, 114, 128, 0.39)",
                  minWidth: "140px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)"
                  e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(107, 114, 128, 0.5)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(107, 114, 128, 0.39)"
                }}
              >
                ← Previous
              </button>

              <button
                onClick={() =>
                  speakText(`${currentTipData.title}. ${currentTipData.description} ${currentTipData.tip}`)
                }
                style={{
                  background: "oklch(0.627 0.265 303.9)", // Using primary color
                  color: "white",
                  border: "none",
                  padding: "16px 32px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 14px 0 rgba(139, 92, 246, 0.39)",
                  minWidth: "160px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)"
                  e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(139, 92, 246, 0.5)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(139, 92, 246, 0.39)"
                }}
              >
                🔊 Read Aloud
              </button>

              <button
                onClick={nextTip}
                style={{
                  background: "#6b7280", // Gray for navigation buttons
                  color: "white",
                  border: "none",
                  padding: "16px 32px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 14px 0 rgba(107, 114, 128, 0.39)",
                  minWidth: "140px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)"
                  e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(107, 114, 128, 0.5)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(107, 114, 128, 0.39)"
                }}
              >
                Next →
              </button>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <button
              onClick={() => handleNavigation("demo")}
              style={{
                background: "#10b981", // Green accent for demo button
                color: "white",
                border: "none",
                padding: "20px 48px",
                fontSize: "1.25rem",
                fontWeight: "700",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 10px 25px 0 rgba(16, 185, 129, 0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)"
                e.currentTarget.style.boxShadow = "0 20px 40px 0 rgba(16, 185, 129, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 10px 25px 0 rgba(16, 185, 129, 0.4)"
              }}
            >
              Ready to Practice? Try the Demo! 🎮
            </button>
          </div>
        </div>
      </div>
    )
  }

  // DemoPage Component
  const DemoPage = () => {
    const currentStepData = steps[currentStep]

    return (
      <div
        style={{
          minHeight: "80vh",
          background: "white", // Changed from gradient to white background
          padding: "32px 20px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <button
          onClick={() => handleNavigation("home")}
          style={{
            position: "fixed",
            top: "24px",
            left: "24px",
            background: "white",
            color: "#1e293b",
            border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
            padding: "12px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontWeight: "600",
            fontSize: "0.95rem",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "oklch(0.627 0.265 303.9)"
            e.currentTarget.style.color = "white"
            e.currentTarget.style.transform = "translateY(-2px)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "white"
            e.currentTarget.style.color = "#1e293b"
            e.currentTarget.style.transform = "translateY(0)"
          }}
        >
          ← Back to Home
        </button>

        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px", paddingTop: "40px" }}>
            <div
              style={{
                fontSize: "4rem",
                marginBottom: "16px",
                color: "oklch(0.627 0.265 303.9)", 
              }}
            >
              🎮
            </div>
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "800",
                marginBottom: "16px",
                color: "#1e293b",
                letterSpacing: "-0.025em",
              }}
            >
              Table Manners Demo
            </h1>
            <p
              style={{
                fontSize: "1.25rem",
                color: "#64748b", // Changed from orange to gray
                marginBottom: "24px",
              }}
            >
              Practice good table manners step by step!
            </p>
            <div
              style={{
                background: "white",
                padding: "16px 32px",
                borderRadius: "16px",
                display: "inline-block",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
              }}
            >
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  color: "#1e293b",
                }}
              >
                Score: {score} points
              </span>
              <span style={{ fontSize: "1.5rem", marginLeft: "8px" }}>⭐</span>
            </div>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "32px",
              margin: "0 auto",
              maxWidth: "1200px",
              minHeight: "200px", // Add a minimum height if needed
              height: "auto",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "24px",
                  background: "oklch(0.627 0.265 303.9)", // Using primary color
                  borderRadius: "24px",
                  width: "120px",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                  color: "white",
                }}
              >
                {currentStepData.emoji}
              </div>
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  marginBottom: "16px",
                  color: "#1e293b",
                }}
              >
                {currentStepData.title}
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#64748b",
                  marginBottom: "32px",
                  lineHeight: "1.6",
                }}
              >
                {currentStepData.instruction}
              </p>

              <div
                style={{
                  background: "#f1f5f9",
                  borderRadius: "12px",
                  height: "8px",
                  margin: "32px 0",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    background: "oklch(0.627 0.265 303.9)", // Using primary color for progress
                    height: "100%",
                    width: `${((currentStep + 1) / steps.length) * 100}%`,
                    transition: "width 0.5s ease",
                    borderRadius: "12px",
                  }}
                ></div>
              </div>
            </div>

            {/* Step 1: Wash Hands */}
            {currentStep === 0 && (
              <div style={{ textAlign: "center" }}>
                <div
                  onClick={() => handleAction("washHands")}
                  style={{
                    fontSize: "8rem",
                    margin: "32px auto",
                    padding: "32px",
                    borderRadius: "24px",
                    background: "#06b6d4", // Keeping cyan for wash hands
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    width: "200px",
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 25px 0 rgba(6, 182, 212, 0.4)",
                    color: "white",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05) translateY(-4px)"
                    e.currentTarget.style.boxShadow = "0 20px 40px 0 rgba(6, 182, 212, 0.5)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1) translateY(0)"
                    e.currentTarget.style.boxShadow = "0 10px 25px 0 rgba(6, 182, 212, 0.4)"
                  }}
                >
                  🧼
                </div>
                <p
                  style={{
                    fontSize: "1.25rem",
                    color: "#374151",
                    fontWeight: "600",
                  }}
                >
                  Click the soap to wash your hands!
                </p>
              </div>
            )}

            {/* Step 2: Set Table */}
            {currentStep === 1 && (
              <div>
                <div
                  onClick={() => handleAction("setTable", "plate")}
                  style={{
                    width: "180px",
                    height: "180px",
                    borderRadius: "50%",
                    background: tableItems.plate
                      ? "#d1fae5" // Light green for completed items
                      : "#f8fafc",
                    border: tableItems.plate ? "4px solid #10b981" : "4px solid #cbd5e1",
                    margin: "32px auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: tableItems.plate ? "3rem" : "1.1rem",
                    color: tableItems.plate ? "#1e293b" : "#64748b",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    fontWeight: "600",
                    textAlign: "center",
                    boxShadow: tableItems.plate
                      ? "0 8px 25px 0 rgba(16, 185, 129, 0.3)"
                      : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)"
                  }}
                >
                  {tableItems.plate ? "🍽️" : "Click to place plate"}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "24px",
                    margin: "40px 0",
                    maxWidth: "400px",
                    marginLeft: "auto",
                    marginRight: "auto",
                  }}
                >
                  {[
                    { key: "fork", emoji: "🍴" },
                    { key: "knife", emoji: "🔪" },
                    { key: "spoon", emoji: "🥄" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      onClick={() => handleAction("setTable", item.key)}
                      style={{
                        fontSize: "3.5rem",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        padding: "20px",
                        background: tableItems[item.key] ? "#d1fae5" : "#f8fafc", // Light green for completed
                        borderRadius: "16px",
                        border: tableItems[item.key] ? "3px solid #10b981" : "3px solid #e2e8f0",
                        textAlign: "center",
                        boxShadow: tableItems[item.key]
                          ? "0 8px 25px 0 rgba(16, 185, 129, 0.3)"
                          : "0 2px 4px 0 rgba(0, 0, 0, 0.1)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-4px)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)"
                      }}
                    >
                      {item.emoji}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "24px",
                    maxWidth: "300px",
                    margin: "0 auto",
                  }}
                >
                  {[
                    { key: "napkin", emoji: "🧻" },
                    { key: "glass", emoji: "🥤" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      onClick={() => handleAction("setTable", item.key)}
                      style={{
                        fontSize: "3.5rem",
                        padding: "20px",
                        cursor: "pointer",
                        background: tableItems[item.key] ? "#d1fae5" : "#f8fafc", // Light green for completed
                        borderRadius: "16px",
                        border: tableItems[item.key] ? "3px solid #10b981" : "3px solid #e2e8f0",
                        textAlign: "center",
                        transition: "all 0.3s ease",
                        boxShadow: tableItems[item.key]
                          ? "0 8px 25px 0 rgba(16, 185, 129, 0.3)"
                          : "0 2px 4px 0 rgba(0, 0, 0, 0.1)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-4px)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)"
                      }}
                    >
                      {item.emoji}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Sit Properly */}
            {currentStep === 2 && (
              <div style={{ textAlign: "center" }}>
                <div
                  onClick={() => handleAction("sitProperly")}
                  style={{
                    fontSize: "8rem",
                    margin: "32px auto",
                    padding: "32px",
                    borderRadius: "24px",
                    background: "oklch(0.627 0.265 303.9)", // Using primary color
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    width: "200px",
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 25px 0 rgba(139, 92, 246, 0.4)",
                    color: "white",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05) translateY(-4px)"
                    e.currentTarget.style.boxShadow = "0 20px 40px 0 rgba(139, 92, 246, 0.5)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1) translateY(0)"
                    e.currentTarget.style.boxShadow = "0 10px 25px 0 rgba(139, 92, 246, 0.4)"
                  }}
                >
                  🪑
                </div>
                <p
                  style={{
                    fontSize: "1.25rem",
                    color: "#374151",
                    fontWeight: "600",
                    marginBottom: "24px",
                  }}
                >
                  Click the chair to sit with good posture!
                </p>
                <div
                  style={{
                    marginTop: "32px",
                    padding: "20px",
                    background: "#f8fafc", // Light gray background
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <strong style={{ color: "#1e293b" }}>Remember:</strong>
                  <span style={{ color: "#64748b", marginLeft: "8px" }}>Back straight, feet on floor! 📏</span>
                </div>
              </div>
            )}

            {/* Step 4: Use Napkin */}
            {currentStep === 3 && (
              <div style={{ textAlign: "center" }}>
                <div
                  onClick={() => handleAction("useNapkin")}
                  style={{
                    fontSize: "8rem",
                    margin: "32px auto",
                    padding: "32px",
                    borderRadius: "24px",
                    background: "oklch(0.627 0.265 303.9)", // Using primary color
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    width: "200px",
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 25px 0 rgba(139, 92, 246, 0.4)",
                    color: "white",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05) translateY(-4px)"
                    e.currentTarget.style.boxShadow = "0 20px 40px 0 rgba(139, 92, 246, 0.5)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1) translateY(0)"
                    e.currentTarget.style.boxShadow = "0 10px 25px 0 rgba(139, 92, 246, 0.4)"
                  }}
                >
                  🧻
                </div>
                <p
                  style={{
                    fontSize: "1.25rem",
                    color: "#374151",
                    fontWeight: "600",
                    marginBottom: "24px",
                  }}
                >
                  Click the napkin to place it on your lap!
                </p>
                <div
                  style={{
                    marginTop: "32px",
                    padding: "20px",
                    background: "#f8fafc", // Light gray background
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <strong style={{ color: "#1e293b" }}>Tip:</strong>
                  <span style={{ color: "#64748b", marginLeft: "8px" }}>The napkin protects your clothes! 👕</span>
                </div>
              </div>
            )}

            {/* Step 5: Practice Eating */}
            {currentStep === 4 && (
              <div style={{ textAlign: "center" }}>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: "32px",
                  }}
                >
                  Which utensil would you use for spaghetti? 🍝
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "24px",
                    margin: "40px 0",
                    maxWidth: "400px",
                    marginLeft: "auto",
                    marginRight: "auto",
                  }}
                >
                  <div
                    onClick={() => handleAction("practiceEating")}
                    style={{
                      fontSize: "4rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: "24px",
                      background: "#10b981", // Green for correct answer
                      borderRadius: "16px",
                      boxShadow: "0 8px 25px 0 rgba(16, 185, 129, 0.4)",
                      color: "white",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)"
                      e.currentTarget.style.boxShadow = "0 12px 35px 0 rgba(16, 185, 129, 0.5)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)"
                      e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(16, 185, 129, 0.4)"
                    }}
                  >
                    🍴
                  </div>
                  <div
                    onClick={() => playSound("error")}
                    style={{
                      fontSize: "4rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: "24px",
                      background: "#f8fafc",
                      borderRadius: "16px",
                      border: "3px solid #e2e8f0",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)"
                    }}
                  >
                    🔪
                  </div>
                  <div
                    onClick={() => playSound("error")}
                    style={{
                      fontSize: "4rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: "24px",
                      background: "#f8fafc",
                      borderRadius: "16px",
                      border: "3px solid #e2e8f0",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)"
                    }}
                  >
                    🥄
                  </div>
                </div>
                <p
                  style={{
                    fontSize: "1.25rem",
                    color: "#374151",
                    fontWeight: "600",
                  }}
                >
                  Click on the correct utensil!
                </p>
              </div>
            )}

            {feedback && (
              <div
                style={{
                  background: "oklch(0.627 0.265 303.9)", // Using primary color for feedback
                  color: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  margin: "32px 0",
                  textAlign: "center",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                  boxShadow: "0 8px 25px 0 rgba(139, 92, 246, 0.4)",
                  animation: "bounce 0.5s ease",
                }}
              >
                {feedback}
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              marginTop: "48px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={resetDemo}
              style={{
                background: "#ef4444", // Red for reset button
                color: "white",
                border: "none",
                padding: "16px 32px",
                fontSize: "1rem",
                fontWeight: "600",
                borderRadius: "12px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px 0 rgba(239, 68, 68, 0.39)",
                minWidth: "160px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(239, 68, 68, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(239, 68, 68, 0.39)"
              }}
            >
              🔄 Start Over
            </button>
            <button
              onClick={() => handleNavigation("info")}
              style={{
                background: "oklch(0.627 0.265 303.9)", // Using primary color
                color: "white",
                border: "none",
                padding: "16px 32px",
                fontSize: "1rem",
                fontWeight: "600",
                borderRadius: "12px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px 0 rgba(139, 92, 246, 0.39)",
                minWidth: "160px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 8px 25px 0 rgba(139, 92, 246, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 14px 0 rgba(139, 92, 246, 0.39)"
              }}
            >
              📚 Learn More
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Render the appropriate page based on currentPage state
  if (currentPage === "info") {
    return <InfoPage />
  } else if (currentPage === "demo") {
    return <DemoPage />
  } else {
    return <HomePage />
  }
}

export default function GoodHabitsPage() {
  const router = useRouter()

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Back to main app button */}
      <Button
        variant="outline"
        onClick={() => router.push("/")}
        style={{
          position: "fixed",
          top: "16px",
          right: "16px",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(8px)",
          border: "2px solid oklch(0.627 0.265 303.9)", // Purple border
          padding: "12px 20px",
          borderRadius: "12px",
          fontWeight: "600",
          color: "#1e293b",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "oklch(0.627 0.265 303.9)"
          e.currentTarget.style.color = "white"
          e.currentTarget.style.transform = "translateY(-2px)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.95)"
          e.currentTarget.style.color = "#1e293b"
          e.currentTarget.style.transform = "translateY(0)"
        }}
      >
        <Home style={{ width: "16px", height: "16px" }} />
        Back to Alphabet App
      </Button>

      {/* Good Habits App with internal routing */}
      <GoodHabitsApp />
    </div>
  )
}
