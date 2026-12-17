import { useState } from 'react'

// Lets people rate or correct an AI answer. The chosen button stays
// marked (aria-pressed), and a thank-you message is announced.
export default function FeedbackBar() {
  const [choice, setChoice] = useState(null)
  const options = ['Helpful', 'Wrong', 'Correct it']
  return (
    <div>
      <div className="tk-row" role="group" aria-label="Was this answer helpful?">
        {options.map(o => (
          <button key={o} className="tk-btn" aria-pressed={choice === o} onClick={() => setChoice(o)}>
            {o}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="tk-muted">
        {choice && `Thanks, saved as "${choice}".`}
      </p>
    </div>
  )
}
