import { credentials, jobs } from '../content'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
      <div className="shell">
        <h2 id="experience-title" className="heading text-title">
          Experience
        </h2>
        <ol className="mt-10 sm:mt-14">
          {jobs.map((job) => (
            <li
              key={`${job.dates}-${job.title}`}
              className="grid gap-x-10 gap-y-1 rule-on-scroll relative py-6 md:grid-cols-[11rem_1.1fr_1fr] md:py-8"
            >
              <p className="text-ink-soft tabular-nums">{job.dates}</p>
              <div>
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p>{job.employer}</p>
              </div>
              <p className="mt-2 max-w-[44ch] md:mt-0">{job.detail}</p>
            </li>
          ))}
        </ol>

        <h2 className="heading mt-20 text-2xl sm:mt-28">Education and training</h2>
        <ul className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {credentials.map((credential) => (
            <li key={credential.title}>
              <h3 className="text-lg leading-snug font-semibold">{credential.title}</h3>
              <p className="mt-1 text-ink-soft">
                {credential.issuer}, {credential.year}
              </p>
              {credential.verifyUrl && (
                <a
                  href={credential.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${credential.title}`}
                  className="text-link inline-block py-2"
                >
                  View certificate
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
