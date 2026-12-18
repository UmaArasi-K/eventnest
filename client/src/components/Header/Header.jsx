import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import './Header.css'

const NAV = [
  { id: 'home', label: 'Home', href: '/#top' },
  { id: 'top-vendors', label: 'Top vendors', href: '/#top-vendors' },
  { id: 'vendors', label: 'All vendors', href: '/#vendors' },
]
const SECTION_IDS = ['top-vendors', 'vendors']
const DESKTOP_QUERY = '(min-width: 768px)'

export default function Header({ search, onSearchChange }) {
  const [open, setOpen] = useState(false)
  const onHome = useLocation().pathname === '/'
  const scrolled = useActiveSection(onHome ? SECTION_IDS : [])
  const active = onHome ? scrolled : null

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const media = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e) => e.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    media.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <header className={`header${open ? ' header--open' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          Event<span className="header__logo-accent">Nest</span>
        </Link>

        <button
          className="header__toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg className="header__toggle-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
            />
          </svg>
        </button>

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

        <div
          className="header__menu"
          id="site-menu"
          onClick={(e) => e.target.closest('a') && setOpen(false)}
        >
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

          <div className="header__actions">
            <Link className="header__btn" to="/login?role=customer">Login as Customer</Link>
            <Link className="header__btn header__btn--primary" to="/login?role=vendor">Login as Vendor</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
