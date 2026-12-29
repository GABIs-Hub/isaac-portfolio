import { checks } from '../content'

export function Checks() {
  return (
    <section aria-labelledby="checks-title" className="bg-ink py-20 text-pale sm:py-32">
      <div className="shell">
        <h2 id="checks-title" className="heading text-2xl">
          What I look after
        </h2>
        <dl className="mt-12 grid gap-y-10 sm:mt-16 sm:gap-y-12">
          {checks.map((check) => (
            <div key={check.subject} className="grid items-baseline gap-x-12 gap-y-2 md:grid-cols-[1.2fr_1fr]">
              <dt className="heading text-title"><span className="fill-on-scroll text-lilac">{check.subject}</span>
              </dt>
              <dd className="max-w-[48ch] text-lead">{check.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
