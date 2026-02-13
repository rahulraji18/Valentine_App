import { useState } from "react"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import "./App.css"

function App() {
  const [open, setOpen] = useState<boolean>(false)

  const handleYes = () => {
    confetti({
      particleCount: 200,
      spread: 120,
    })
  }

  const moveNoButton = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget
    btn.style.position = "absolute"
    btn.style.left = Math.random() * 300 + "px"
    btn.style.top = Math.random() * 300 + "px"
  }

  return (
    <div className="container">
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="title"
      >
        Happy Valentine’s Day ❤️
      </motion.h1>

      <button className="main-btn" onClick={() => setOpen(true)}>
        Open My Heart 💌
      </button>

      {open && (
        <div className="card">
          <h2>Will You Be My Valentine? 💍</h2>

          <div className="btn-group">
            <button className="yes-btn" onClick={handleYes}>
              YES ❤️
            </button>

            <button className="no-btn" onMouseEnter={moveNoButton}>
              NO 😅
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
