import { person } from '../content'
import { SeatField } from '../seats/SeatField'

export function Hero() {
  return (
    <section className="shell pt-6 pb-20 sm:pt-10 sm:pb-28">
      <h1 className="arrive heading max-w-[26ch] text-display">
        {person.name} makes sure buildings are built the way they were designed.
      </h1>
      <div className="arrive arrive-second mt-6 flex flex-col gap-x-12 gap-y-6 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[44ch] text-lead">
          I’m a building engineer in Lagos, specialising in quality control and BIM. My projects include The Ark, a
          church auditorium with a capacity of 100,000+.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${person.email}`} className="button button-solid">
            Email Isaac
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="button button-quiet">
            View LinkedIn
          </a>
        </div>
      </div>
      <div className="mt-12 sm:mt-10">
        <SeatField />
      </div>
    </section>
  )
}
