import { Link } from 'react-router-dom'
import './Header.css'

export default function Header({ search, onSearchChange }) {
  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          Event<span className="header__logo-accent">Nest</span>
        </Link>

        <nav className="header__nav" aria-label="Main">
          <a className="header__link" href="/#top-vendors">Top vendors</a>
          <a className="header__link" href="/#vendors">All vendors</a>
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
