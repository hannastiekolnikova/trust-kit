// Shows how sure the AI is: in words, with a shape, and with colour.
// Never colour alone, so it also works for colour-blind users.
const LEVELS = {
  sure:   { icon: '●', text: 'Sure',   hint: 'Read directly from the source' },
  likely: { icon: '◐', text: 'Likely', hint: 'Probably right, worth a quick check' },
  unsure: { icon: '○', text: 'Unsure', hint: 'The AI is guessing. Please check' },
}

export default function ConfidenceLabel({ level = 'sure' }) {
  const l = LEVELS[level]
  return (
    <span className={`tk-confidence tk-${level}`} title={l.hint}>
      <span aria-hidden="true">{l.icon}</span> {l.text}
      <span className="tk-sr"> confidence: {l.hint}</span>
    </span>
  )
}
