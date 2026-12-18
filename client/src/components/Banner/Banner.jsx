import './Banner.css'

function scrollToResults() {
  document.getElementById('vendors')?.scrollIntoView({ behavior: 'smooth' })
}

function FilterSelect({ id, label, value, onChange, allLabel, options }) {
  return (
    <div className="banner__field">
      <label className="banner__label" htmlFor={id}>{label}</label>
      <select id={id} className="banner__select" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  )
}

export default function Banner({ cities, categories, city, category, onCityChange, onCategoryChange }) {
  return (
    <section className="banner">
      <div className="banner__inner container">
        <h1 className="banner__title">Find the perfect vendors for your event</h1>

        <form className="banner__card" onSubmit={(e) => { e.preventDefault(); scrollToResults() }}>
          <FilterSelect id="city-filter" label="City" value={city} onChange={onCityChange} allLabel="All cities" options={cities} />
          <FilterSelect id="category-filter" label="Category" value={category} onChange={onCategoryChange} allLabel="All categories" options={categories} />
          <button className="banner__submit" type="submit">Search</button>
        </form>
      </div>
    </section>
  )
}
