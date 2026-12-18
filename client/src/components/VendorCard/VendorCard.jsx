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
        {isTop && (
          <span className="vendor-card__star" role="img" aria-label="Top vendor" title="Top vendor">
            <svg className="vendor-card__star-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"
              />
            </svg>
          </span>
        )}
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
