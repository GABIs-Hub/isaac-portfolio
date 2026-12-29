import { person } from '../content'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="shell flex items-center justify-between py-3 sm:py-5">
      <a href="#main" className="hidden py-2.5 font-semibold sm:block">
        {person.name}
      </a>
      <nav aria-label="Main" className="w-full sm:w-auto">
        <ul className="flex justify-between sm:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link block py-2.5">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
