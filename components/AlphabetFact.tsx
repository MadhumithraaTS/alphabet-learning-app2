import React from "react"

const facts = [
  "The English alphabet has 26 letters.",
  "The letter 'E' is the most commonly used letter in English.",
  "The word 'alphabet' comes from the first two Greek letters: alpha and beta.",
  "The letter 'A' was first used by the Phoenicians around 1200 BC.",
  "The only vowel not on the top row of a keyboard is 'A'.",
  "The dot over the letters 'i' and 'j' is called a tittle.",
  "The longest word you can type using only the top row of a keyboard is 'typewriter'.",
  "The letter 'Z' is the least frequently used letter in written English.",
]

type AlphabetFactState = {
  fact: string
}

export class AlphabetFact extends React.Component<{}, AlphabetFactState> {
  constructor(props: {}) {
    super(props)
    this.state = {
      fact: facts[0],
    }
  }

  componentDidMount() {
    this.showNewFact()
  }

  showNewFact = () => {
    let newFact = this.state.fact
    while (newFact === this.state.fact && facts.length > 1) {
      newFact = facts[Math.floor(Math.random() * facts.length)]
    }
    this.setState({ fact: newFact })
  }

  render() {
    return (
      <div style={{
        background: "#f3e8ff",
        border: "2px solid #a78bfa",
        borderRadius: "12px",
        padding: "20px",
        margin: "24px auto",
        maxWidth: 500,
        textAlign: "center",
        boxShadow: "0 4px 16px rgba(167,139,250,0.08)"
      }}>
        <h3 style={{ color: "#7c3aed", fontWeight: 700, fontSize: "1.3rem", marginBottom: 12 }}>
           Did You Know?
        </h3>
        <p style={{ color: "#4c1d95", fontSize: "1.1rem", marginBottom: 16 }}>
          {this.state.fact}
        </p>
        <button
          onClick={this.showNewFact}
          style={{
            background: "#a78bfa",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 18px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "1rem",
            transition: "background 0.2s"
          }}
        >
          Show Another Fact
        </button>
      </div>
    )
  }
}