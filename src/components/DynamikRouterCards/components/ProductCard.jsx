import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => (
  <article className="product-card">
    <Link className="product-image-link" to={`/menu/${product.id}`} aria-label={`View ${product.title}`}>
      <img className="product-image" src={product.thumbnail} alt={product.title} loading="lazy" />
    </Link>
    <div className="product-card-content">
      <p className="product-category">{product.category}</p>
      <h2>{product.title}</h2>
      <p className="product-description">{product.description}</p>
      <div className="product-card-bottom">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <Link className="details-button" to={`/menu/${product.id}`}>Go Details Page</Link>
      </div>
    </div>
  </article>
)

export default ProductCard
