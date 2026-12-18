import VendorCard from '../VendorCard/VendorCard.jsx'
import './VendorGrid.css'

export default function VendorGrid({ vendors, total, loading, error }) {
  return (
    <section className="vendor-grid" id="vendors">
      <div className="vendor-grid__head">
        <h2 className="vendor-grid__title">All vendors</h2>
        <p className="vendor-grid__count" aria-live="polite">
          {loading ? 'Loading…' : `${total} ${total === 1 ? 'vendor' : 'vendors'} found`}
        </p>
      </div>

      {error && <p className="vendor-grid__message vendor-grid__message--error">Could not load vendors: {error}</p>}
      {!loading && !error && total === 0 && (
        <p className="vendor-grid__message">No vendors match your filters.</p>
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
