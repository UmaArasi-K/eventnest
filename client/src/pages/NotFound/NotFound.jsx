import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found-page">
      <Header />
      <main className="not-found container">
        <h1 className="not-found__title">Page not found</h1>
        <p className="not-found__text">The page you are looking for does not exist.</p>
        <Link className="not-found__link" to="/">Back to home</Link>
      </main>
    </div>
  )
}
