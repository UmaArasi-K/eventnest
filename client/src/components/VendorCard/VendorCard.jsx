import './VendorCard.css'

export default function VendorCard({ vendor }) {
  const { name, category, city, image, isTop } = vendor
  return (
    <article className="vendor-card">
      <div className="vendor-card__media">
        <img
          className="vendor-card__image"
          src={image}
          alt={`${category} ${name}`}
          loading="lazy"
        />
        {isTop && <span className="vendor-card__badge">Top vendor</span>}
      </div>
      <div className="vendor-card__body">
        <h3 className="vendor-card__title">{name}</h3>
        <p className="vendor-card__category">{category}</p>
        <p className="vendor-card__city">
          <span className="vendor-card__pin" aria-hidden="true">📍</span>
          {city}
        </p>
      </div>
    </article>
  )
}
