# Trust Kit

**Accessible React components for AI interfaces.** They show what the AI knows, what it guessed, and what stays in the user's hands.

**Live demo:** https://hannastiekolnikova.github.io/trust-kit/

I'm a UX/UI and AI product designer, and sign language is one of my native languages. I kept designing the same "trust" patterns for AI products, so I built them as reusable, accessible components. The kit started as a Figma concept in my portfolio; this is the code version.

## Components
| Component | Problem it solves | Accessibility |
|---|---|---|
| `ConfidenceLabel` | People need to know when to double-check an AI answer | Word + shape + colour, never colour alone |
| `SourceCitation` | Every claim should be checkable in seconds | Real button, `aria-expanded`, keyboard friendly |
| `GenerationState` | Waiting feels shorter with real progress; Stop must always be there | Steps announced with `aria-live`, respects reduced motion |
| `FeedbackBar` | Users should be able to rate and correct the AI | `aria-pressed`, announced confirmation |
| `UndoLog` | AI agents act for us, so every action must be reversible | Undo never times out |
| `HumanHandoff` | A chatbot that dead-ends is a locked door | Offers sign language video, honest waiting time |

## Colour tokens
Light and dark themes in `src/tokens.css`. All 15 text/background pairs pass **WCAG 2.2 AA**, checked with my own [contrast-check](https://github.com/hannastiekolnikova/contrast-check) tool (`tokens-contrast.json`).

## Run it locally
```
npm install
npm run dev
```

Built with React and Vite. Every push to `main` deploys to GitHub Pages automatically.
