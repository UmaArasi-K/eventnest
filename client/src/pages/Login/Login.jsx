import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import './Login.css'

export default function Login() {
  const [params] = useSearchParams()
  const role = params.get('role') === 'vendor' ? 'Vendor' : 'Customer'
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true) // No real auth: this is a placeholder.
  }

  return (
    <>
      <Header />
      <main className="login container">
        <form className="login__form" onSubmit={handleSubmit}>
          <h1 className="login__title">Login as {role}</h1>

          <label className="login__label" htmlFor="email">Email</label>
          <input className="login__input" id="email" type="email" required autoComplete="email" />

          <label className="login__label" htmlFor="password">Password</label>
          <input className="login__input" id="password" type="password" required autoComplete="current-password" />

          <button className="login__submit" type="submit">Login</button>

          {submitted && (
            <p className="login__note" role="status">
              Demo only: there is no real authentication yet.
            </p>
          )}
          <Link className="login__back" to="/">Back to home</Link>
        </form>
      </main>
    </>
  )
}
