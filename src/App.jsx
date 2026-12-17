import ConfidenceLabel from './components/ConfidenceLabel.jsx'
import SourceCitation from './components/SourceCitation.jsx'
import GenerationState from './components/GenerationState.jsx'
import FeedbackBar from './components/FeedbackBar.jsx'
import UndoLog from './components/UndoLog.jsx'
import HumanHandoff from './components/HumanHandoff.jsx'

// Each demo: a name, what problem it solves, the live component,
// and how it is made accessible.
const DEMOS = [
  {
    name: 'Confidence label',
    why: 'People need to know when to double-check an AI answer.',
    demo: <div className="tk-row"><ConfidenceLabel level="sure" /><ConfidenceLabel level="likely" /><ConfidenceLabel level="unsure" /></div>,
    a11y: ['Word + shape + colour, never colour alone', 'Screen readers hear the full meaning'],
  },
  {
    name: 'Source citation',
    why: 'Every claim should be checkable in seconds.',
    demo: <p>Your tax return is due on 31 March<SourceCitation n={1} source="Letter from the tax office, line 4" />.</p>,
    a11y: ['Real button with aria-expanded', 'Works with keyboard: Tab, then Enter'],
  },
  {
    name: 'Generation state',
    why: 'Waiting for AI feels shorter when you see real progress, and Stop must always be there.',
    demo: <GenerationState />,
    a11y: ['Each step is announced (aria-live)', 'No animation when "reduce motion" is on', 'Errors say what to do next'],
  },
  {
    name: 'Feedback',
    why: 'Users should be able to rate and correct the AI.',
    demo: <FeedbackBar />,
    a11y: ['aria-pressed shows the chosen option', 'Thank-you message is announced'],
  },
  {
    name: 'Undo log',
    why: 'AI agents act for us. Every action should be visible and reversible.',
    demo: <UndoLog />,
    a11y: ['Undo stays until the user decides, not 3 seconds', 'Plain-language description of each action'],
  },
  {
    name: 'Human handoff',
    why: 'A chatbot that dead-ends is a locked door, especially for people who cannot phone a hotline.',
    demo: <HumanHandoff />,
    a11y: ['Offers sign language video', 'Honest waiting time', 'Context passed on, no repeating'],
  },
]

export default function App() {
  return (
    <main>
      <header className="tk-hero">
        <p className="tk-kicker">Open source · React · WCAG 2.2 AA</p>
        <h1>Trust Kit</h1>
        <p className="tk-lead">Accessible React components for AI interfaces: show what the AI knows, what it guessed, and what stays in the user's hands.</p>
        <p className="tk-muted">Designed and built by <a href="https://hannastiekolnikova.github.io">Hanna Stiekolnikova</a> · <a href="https://github.com/hannastiekolnikova/trust-kit">Code on GitHub</a></p>
      </header>

      {DEMOS.map(d => (
        <section key={d.name} className="tk-card" aria-labelledby={d.name}>
          <div>
            <h2 id={d.name}>{d.name}</h2>
            <p>{d.why}</p>
            <ul className="tk-a11y">{d.a11y.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="tk-stage">{d.demo}</div>
        </section>
      ))}

      <footer className="tk-muted">Try it with only the keyboard (Tab, Enter) or with a screen reader.</footer>
    </main>
  )
}
