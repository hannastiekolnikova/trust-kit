import { useEffect, useRef, useState } from 'react'

// Shows what the AI is doing step by step, with a Stop button that is
// always visible. Screen readers hear each step (aria-live).
const STEPS = ['Reading page 1 of 3', 'Reading page 2 of 3', 'Reading page 3 of 3', 'Writing the summary']

export default function GenerationState() {
  const [status, setStatus] = useState('idle') // idle | working | done | stopped | failed
  const [step, setStep] = useState(0)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])

  function start(fail = false) {
    setStatus('working')
    setStep(0)
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      setStep(s => {
        if (fail && s === 1) { clearInterval(timer.current); setStatus('failed'); return s }
        if (s >= STEPS.length - 1) { clearInterval(timer.current); setStatus('done'); return s }
        return s + 1
      })
    }, 900)
  }

  function stop() {
    clearInterval(timer.current)
    setStatus('stopped')
  }

  const message = {
    idle: 'Ready.',
    working: STEPS[step] + '…',
    done: 'Done. Summary is ready.',
    stopped: 'Stopped. Nothing was changed.',
    failed: "I couldn't read page 2. Try a clearer photo.",
  }[status]

  return (
    <div className="tk-gen">
      <div className="tk-progress" aria-hidden="true">
        {STEPS.map((_, i) => (
          <i key={i} className={status !== 'idle' && i <= step ? 'on' : ''} />
        ))}
      </div>
      <p role="status" aria-live="polite" className={status === 'failed' ? 'tk-error' : ''}>{message}</p>
      <div className="tk-row">
        {status === 'working'
          ? <button className="tk-btn" onClick={stop}>Stop</button>
          : <>
              <button className="tk-btn tk-primary" onClick={() => start(false)}>Start</button>
              <button className="tk-btn" onClick={() => start(true)}>Start (with an error)</button>
            </>}
      </div>
    </div>
  )
}
