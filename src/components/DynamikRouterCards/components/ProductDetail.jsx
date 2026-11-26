import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

const ProductDetail = () => {
  const { id } = useParams()
  const [result, setResult] = useState({ id: null, product: null, status: 'loading', error: '' })

  useEffect(() => {
    const controller = new AbortController()

    const loadProduct = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        })
        setResult({ id, product: response.data, status: 'success', error: '' })
      } catch (requestError) {
        if (axios.isCancel(requestError)) return
        setResult({
          id,
          product: null,
          status: 'error',
          error: requestError.response?.status === 404
            ? 'We couldn’t find that product.'
            : 'Product details could not be loaded. Please try again.',
        })
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id])

  const status = result.id === id ? result.status : 'loading'
  const product = result.id === id ? result.product : null

  return (
    <section className="content-page detail-page">
      <Link className="back-link" to="/menu">← Back to menu</Link>
      {status === 'loading' && <p className="notice" role="status">Loading product…</p>}
      {status === 'error' && <p className="notice error-notice" role="alert">{result.error}</p>}
      {status === 'success' && product && (
        <article className="detail-card">
          <div className="detail-image-wrap">
            <img className="detail-image" src={product.thumbnail} alt={product.title} />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.title}</h1>
            <p className="detail-description">{product.description}</p>
            <div className="detail-meta">
              <span className="detail-price">${product.price.toFixed(2)}</span>
              <span className="detail-rating">★ {product.rating} / 5</span>
            </div>
            {product.brand && <p className="detail-brand">By {product.brand}</p>}
          </div>
        </article>
      )}
    </section>
  )
}

export default ProductDetail
