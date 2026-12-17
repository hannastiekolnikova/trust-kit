import { useState } from 'react'

// A visible list of what the AI did, with Undo on every action.
// Undo does not disappear after 3 seconds: people need time.
const START = [
  { id: 1, text: 'Added "Tax deadline, 31 March" to your calendar', undone: false },
  { id: 2, text: 'Drafted a reply to the tax office (not sent)', undone: false },
]

export default function UndoLog() {
  const [items, setItems] = useState(START)
  const toggle = id => setItems(items.map(i => (i.id === id ? { ...i, undone: !i.undone } : i)))
  return (
    <ul className="tk-log">
      {items.map(i => (
        <li key={i.id} className={i.undone ? 'tk-undone' : ''}>
          <span>{i.undone ? 'Undone: ' : ''}{i.text}</span>
          <button className="tk-link" onClick={() => toggle(i.id)}>
            {i.undone ? 'Redo' : 'Undo'}
          </button>
        </li>
      ))}
    </ul>
  )
}
