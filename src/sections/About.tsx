import { person } from '../content'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-pale py-20 sm:py-28">
      <div className="shell grid items-center gap-x-16 gap-y-10 md:grid-cols-[20rem_1fr] lg:gap-x-24">
        <img
          src="/images/isaac.jpg"
          alt="Isaac Ogabi in an aubergine suit, smiling"
          width={400}
          height={400}
          loading="lazy"
          className="uncover-on-scroll aspect-4/5 w-full max-w-80 rounded-sm object-cover object-[48%_0]"
        />
        <div>
          <h2 id="about-title" className="heading text-title">
            About Isaac
          </h2>
          <div className="mt-6 max-w-[56ch] space-y-5 text-lead">
            <p>
              I started on construction sites in 2015, on placements and as a trainee, and finished my degree at{' '}
              {person.university} in 2019. After a spell as a site engineer I moved into quality control in 2021.
            </p>
            <p>
              I became a quality control manager in 2023. I have worked on homes, commercial space, university buildings and
              a church auditorium with a capacity of 100,000+.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
