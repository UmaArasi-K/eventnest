import './Banner.css'

export default function Banner({ cities, city, onCityChange }) {
  return (
    <section className="banner">
      <div className="banner__inner container">
        <h1 className="banner__title">Find the perfect vendors for your event</h1>
        <p className="banner__subtitle">Photographers, caterers, decorators, venues and more.</p>

        <div className="banner__filters">
          <label className="banner__label" htmlFor="city-filter">City</label>
          <select
            id="city-filter"
            className="banner__select"
            value={city}
            onChange={(e) => onCityChange(e.target.value)}
          >
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}
