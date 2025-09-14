"use client"
import { useNavigate } from "react-router-dom"

const HomePage = () => {
  const navigate = useNavigate()

  const playSound = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  const handleNavigation = (path) => {
    playSound()
    navigate(path)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🍽️ Good Table Manners</h1>
        <p>Learn how to be polite and proper at the dinner table!</p>
      </div>

      <div className="grid">
        <div className="card" style={{ textAlign: "center" }}>
          <div className="emoji">📚</div>
          <h2>Learn About Table Manners</h2>
          <p>Discover why good table manners are important and how they help us be respectful to others.</p>
          <button className="nav-button primary" onClick={() => handleNavigation("/info")}>
            Learn More
          </button>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <div className="emoji">🎮</div>
          <h2>Interactive Demo</h2>
          <p>Practice setting the table and learn proper dining etiquette through fun interactive activities!</p>
          <button className="nav-button secondary" onClick={() => handleNavigation("/demo")}>
            Start Demo
          </button>
        </div>
      </div>

      <div className="card">
        <h2>🌟 What You'll Learn</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🍴</div>
            <h3>Proper Utensil Use</h3>
            <p>Learn which fork, knife, and spoon to use for different foods</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🪑</div>
            <h3>Sitting Properly</h3>
            <p>How to sit up straight and keep your feet on the floor</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🗣️</div>
            <h3>Polite Conversation</h3>
            <p>What to talk about and how to be a good listener</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🧼</div>
            <h3>Cleanliness</h3>
            <p>Washing hands before eating and using napkins properly</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
