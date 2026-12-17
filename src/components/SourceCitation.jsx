import { useState, useId } from 'react'

// A small numbered link after a claim. Clicking it shows where the claim
// comes from, so people can check the AI in seconds.
export default function SourceCitation({ n, source }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <button
        className="tk-cite"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        [{n}]<span className="tk-sr"> show source</span>
      </button>
      {open && (
        <span id={id} className="tk-cite-box" role="note">
          Source {n}: {source}
        </span>
      )}
    </>
  )
}
