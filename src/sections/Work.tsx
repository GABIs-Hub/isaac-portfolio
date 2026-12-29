import { leadProject, otherProjects } from '../content'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-pale py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h2 id="work-title" className="heading text-title">
              {leadProject.name}
            </h2>
            <p className="mt-6 max-w-[56ch] text-lead">{leadProject.summary}</p>
          </div>
          <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {leadProject.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-ink-soft">{fact.label}</dt>
                <dd className="text-lg font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h2 className="heading mt-20 text-2xl sm:mt-28">Other projects</h2>
        <ul className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {otherProjects.map((project) => (
            <li key={project.name}>
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="mt-1 text-ink-soft">{project.role}</p>
              <p className="mt-3 max-w-[48ch]">{project.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
