// A clear way out of the chatbot: talk to a person, with an honest
// waiting time and the conversation passed on.
export default function HumanHandoff({ wait = 'about 6 min' }) {
  return (
    <div className="tk-handoff">
      <p><strong>I can't change your contract myself. A person can.</strong></p>
      <p className="tk-muted">By chat or by video with a sign language interpreter · {wait}. They'll see our conversation, so you don't have to repeat anything.</p>
      <button className="tk-btn tk-primary">Talk to a person</button>
    </div>
  )
}
