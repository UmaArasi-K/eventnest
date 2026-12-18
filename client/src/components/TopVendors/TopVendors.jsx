import VendorCard from '../VendorCard/VendorCard.jsx'
import './TopVendors.css'

export default function TopVendors({ vendors }) {
  if (vendors.length === 0) return null
  return (
    <section className="top-vendors" id="top-vendors">
      <h2 className="top-vendors__title">Top vendors</h2>
      <ul className="top-vendors__strip" aria-label="Top vendors, scroll horizontally">
        {vendors.map((v) => (
          <li key={v.id} className="top-vendors__item">
            <VendorCard vendor={v} />
          </li>
        ))}
      </ul>
    </section>
  )
}
