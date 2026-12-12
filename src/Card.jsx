
import './Products.css';

function Card({ image, title, price }) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        <img alt={title || 'Marketplace product'} loading="lazy" src={image} />
      </div>
      <div className="product-card-details">
        <h2>{title}</h2>
        <p>{price}</p>
      </div>
    </article>
  )
}

export default Card