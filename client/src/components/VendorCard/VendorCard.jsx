import './VendorCard.css'

export default function VendorCard({ vendor }) {
  const { name, category, city, image, isTop } = vendor
  return (
    <article className={`vendor-card${isTop ? ' vendor-card--top' : ''}`}>
      <div className="vendor-card__media">
        <img className="vendor-card__image" src={image} alt={name} loading="lazy" />
        {isTop && <span className="vendor-card__badge">Top vendor</span>}
      </div>
      <div className="vendor-card__body">
        <h3 className="vendor-card__title">{name}</h3>
        <p className="vendor-card__meta">{category} · {city}</p>
      </div>
    </article>
  )
}
