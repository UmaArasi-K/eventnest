import { useRef, useState } from 'react'
import './TopVendors.css'

export default function TopVendors({ vendors, onSelect }) {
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
              <button
                className="top-vendors__vendor"
                type="button"
                aria-label={`Search for ${v.name}`}
                onClick={() => onSelect(v.name)}
              >
                <img className="top-vendors__thumb" src={v.image} alt="" loading="lazy" />
                <span className="top-vendors__text">
                  <span className="top-vendors__name">{v.name}</span>
                  <span className="top-vendors__category">{v.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
