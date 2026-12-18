import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import './Header.css'

const NAV = [
  { id: 'home', label: 'Home', href: '/#top' },
  { id: 'top-vendors', label: 'Top vendors', href: '/#top-vendors' },
  { id: 'vendors', label: 'All vendors', href: '/#vendors' },
]
const SECTION_IDS = ['top-vendors', 'vendors']

export default function Header({ search, onSearchChange }) {
  const onHome = useLocation().pathname === '/'
  const scrolled = useActiveSection(onHome ? SECTION_IDS : [])
  const active = onHome ? scrolled : null

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          Event<span className="header__logo-accent">Nest</span>
        </Link>

        <nav className="header__nav" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.id}
              className={`header__link${active === item.id ? ' header__link--active' : ''}`}
              href={item.href}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {onSearchChange && (
          <form className="header__search" role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="visually-hidden" htmlFor="vendor-search">Search vendors by name</label>
            <input
              id="vendor-search"
              className="header__input"
              type="search"
              placeholder="Search vendors by name"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </form>
        )}

        <div className="header__actions">
          <Link className="header__btn" to="/login?role=customer">Login as Customer</Link>
          <Link className="header__btn header__btn--primary" to="/login?role=vendor">Login as Vendor</Link>
        </div>
      </div>
    </header>
  )
}
