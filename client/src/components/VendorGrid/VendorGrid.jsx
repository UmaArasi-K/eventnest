import VendorCard from '../VendorCard/VendorCard.jsx'
import './VendorGrid.css'

export default function VendorGrid({ vendors, total, loading, error, heading, filtersActive, onClear }) {
  const empty = !loading && !error && total === 0

  return (
    <section className="vendor-grid" id="vendors">
      <div className="vendor-grid__head">
        <h2 className="vendor-grid__title" aria-live="polite">
          {filtersActive ? (loading ? 'Searching…' : heading) : 'All vendors'}
        </h2>
        {!filtersActive && !loading && <p className="vendor-grid__count">{heading}</p>}
        {filtersActive && (
          <button className="vendor-grid__clear" type="button" onClick={onClear}>
            Clear filters
          </button>
        )}
      </div>

      {error && <p className="vendor-grid__error">Could not load vendors: {error}</p>}

      {empty && (
        <div className="vendor-grid__empty">
          <span className="vendor-grid__empty-icon" aria-hidden="true">🔍</span>
          <h3 className="vendor-grid__empty-title">No vendors match your search</h3>
          <p className="vendor-grid__empty-hint">Try a different name, or clear the filters to see everyone.</p>
          {filtersActive && (
            <button className="vendor-grid__clear" type="button" onClick={onClear}>
              Clear filters
            </button>
          )}
        </div>
      )}

      <ul className="vendor-grid__list">
        {vendors.map((v) => (
          <li key={v.id}>
            <VendorCard vendor={v} />
          </li>
        ))}
      </ul>
    </section>
  )
}
