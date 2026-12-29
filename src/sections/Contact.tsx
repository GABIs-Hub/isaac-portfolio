import { useState } from 'react'
import { person } from '../content'

type CopyState = 'idle' | 'copied' | 'failed'

const copyLabels: Record<CopyState, string> = {
  idle: 'Copy address',
  copied: 'Address copied',
  failed: 'Select the address to copy it',
}

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <footer id="contact" className="bg-plum pt-20 pb-10 text-pale sm:pt-28">
      <div className="shell">
        <h2 className="heading max-w-[18ch] text-title">Talk to me about quality on your project</h2>
        <a
          href={`mailto:${person.email}`}
          className="text-link mt-10 inline-block text-[clamp(1.375rem,0.7rem+3.2vw,3rem)] leading-tight break-words"
        >
          {person.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={copyEmail} className="button button-quiet">
            <span aria-live="polite">{copyLabels[copyState]}</span>
          </button>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-11 items-center"
          >
            LinkedIn
          </a>
        </div>
        <p className="mt-20 text-lilac">
          {person.name}, {person.location}
        </p>
      </div>
    </footer>
  )
}
