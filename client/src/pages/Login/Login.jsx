import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import './Login.css'

const ROLES = [
  { value: 'customer', label: 'Customer' },
  { value: 'vendor', label: 'Vendor' },
]

export default function Login() {
  const [params, setParams] = useSearchParams()
  const role = params.get('role') === 'vendor' ? 'vendor' : 'customer'
  const roleLabel = ROLES.find((r) => r.value === role).label
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true) // No real auth: this is a placeholder.
  }

  return (
    <div className="login-page">
      <Header />
      <main className="login container">
        <form className="login__form" onSubmit={handleSubmit}>
          <h1 className="login__title">Login as {roleLabel}</h1>

          <fieldset className="login__roles">
            <legend className="visually-hidden">Login as</legend>
            {ROLES.map((r) => (
              <label key={r.value} className="login__role">
                <input
                  className="login__role-input visually-hidden"
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={role === r.value}
                  onChange={() => setParams({ role: r.value }, { replace: true })}
                />
                <span className="login__role-label">{r.label}</span>
              </label>
            ))}
          </fieldset>

          <label className="login__label" htmlFor="email">Email</label>
          <input
            className="login__input"
            id="email"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />

          <label className="login__label" htmlFor="password">Password</label>
          <div className="login__password">
            <input
              className="login__input login__input--password"
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
            />
            <button
              className="login__toggle"
              type="button"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button className="login__submit" type="submit">Login</button>

          {submitted && (
            <p className="login__note" role="status">
              Demo only: there is no real authentication yet.
            </p>
          )}
          <Link className="login__back" to="/">Back to home</Link>
        </form>
      </main>
    </div>
  )
}
