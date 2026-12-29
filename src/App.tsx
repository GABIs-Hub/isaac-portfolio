import { About } from './sections/About'
import { Checks } from './sections/Checks'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { SiteHeader } from './sections/SiteHeader'
import { Work } from './sections/Work'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="button button-solid absolute top-2 left-2 z-10 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Checks />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  )
}
