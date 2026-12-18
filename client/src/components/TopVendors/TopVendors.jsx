import { useRef, useState } from 'react'
import VendorCard from '../VendorCard/VendorCard.jsx'
import './TopVendors.css'

export default function TopVendors({ vendors }) {
  const stripRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  if (vendors.length === 0) return null

  function updateEdge() {
    const el = stripRef.current
    setEdge({
      start: el.scrollLeft <= 0,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    })
  }

  function scrollByPage(direction) {
    const el = stripRef.current
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className="top-vendors" id="top-vendors">
      <div className="top-vendors__head">
        <h2 className="top-vendors__title">Top vendors</h2>
        <div className="top-vendors__arrows">
          <button
            className="top-vendors__arrow"
            type="button"
            aria-label="Scroll top vendors left"
            disabled={edge.start}
            onClick={() => scrollByPage(-1)}
          >
            ‹
          </button>
          <button
            className="top-vendors__arrow"
            type="button"
            aria-label="Scroll top vendors right"
            disabled={edge.end}
            onClick={() => scrollByPage(1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className={`top-vendors__viewport${edge.end ? ' top-vendors__viewport--end' : ''}`}>
        <ul
          className="top-vendors__strip"
          ref={stripRef}
          onScroll={updateEdge}
          aria-label="Top vendors, scroll horizontally"
        >
          {vendors.map((v) => (
            <li key={v.id} className="top-vendors__item">
              <VendorCard vendor={v} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
