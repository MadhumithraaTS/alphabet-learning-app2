"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const InfoPage = () => {
  const navigate = useNavigate()
  const [currentTip, setCurrentTip] = useState(0)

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

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tableMannersTips.length)
  }

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + tableMannersTips.length) % tableMannersTips.length)
  }

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1.1
      window.speechSynthesis.speak(utterance)
    }
  }

  const currentTipData = tableMannersTips[currentTip]

  return (
    <div className="container">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="header">
        <h1>📖 Table Manners Information</h1>
        <p>Learn the important rules for eating politely with others</p>
      </div>

      <div className="card">
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div className="emoji">{currentTipData.emoji}</div>
          <h2>{currentTipData.title}</h2>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentTip + 1) / tableMannersTips.length) * 100}%` }}
            ></div>
          </div>
          <p style={{ color: "#666", marginBottom: "10px" }}>
            Tip {currentTip + 1} of {tableMannersTips.length}
          </p>
        </div>

        <div className="speech-bubble">
          <p style={{ fontSize: "1.2rem", lineHeight: "1.6", marginBottom: "20px" }}>{currentTipData.description}</p>
          <div
            style={{ background: "#f8f9fa", padding: "15px", borderRadius: "10px", borderLeft: "4px solid #28a745" }}
          >
            <strong>💡 Pro Tip:</strong> {currentTipData.tip}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px" }}>
          <button className="nav-button" onClick={prevTip}>
            ← Previous
          </button>

          <button
            className="nav-button success"
            onClick={() => speakText(`${currentTipData.title}. ${currentTipData.description} ${currentTipData.tip}`)}
          >
            🔊 Read Aloud
          </button>

          <button className="nav-button" onClick={nextTip}>
            Next →
          </button>
        </div>
      </div>

      <div className="card">
        <h2>🎯 Why Table Manners Matter</h2>
        <div className="grid">
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>🤝</div>
            <h3>Shows Respect</h3>
            <p>Good manners show that you care about the people eating with you</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>😊</div>
            <h3>Makes Meals Fun</h3>
            <p>When everyone uses good manners, mealtime is more enjoyable for everyone</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>🌟</div>
            <h3>Builds Confidence</h3>
            <p>Knowing proper manners helps you feel confident in any dining situation</p>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          className="nav-button primary"
          onClick={() => navigate("/demo")}
          style={{ fontSize: "1.3rem", padding: "20px 40px" }}
        >
          Ready to Practice? Try the Demo! 🎮
        </button>
      </div>
    </div>
  )
}

export default InfoPage
