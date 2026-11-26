import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard'

const PRODUCTS_URL = 'https://dummyjson.com/products/category/beauty?limit=30'

const Menu = () => {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
      try {
        const response = await axios.get(PRODUCTS_URL, { signal: controller.signal })
        setProducts(response.data.products)
        setStatus('success')
      } catch (requestError) {
        if (axios.isCancel(requestError)) return
        setError('Products could not be loaded. Please try again.')
        setStatus('error')
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [])

  return (
    <section className="content-page menu-page">
      <div className="section-heading">
        <p className="eyebrow">Picked just for you</p>
        <h1>Explore the menu</h1>
        <p>Little things that make every day a bit more delightful.</p>
      </div>
      {status === 'loading' && <p className="notice" role="status">Loading products…</p>}
      {status === 'error' && <p className="notice error-notice" role="alert">{error}</p>}
      {status === 'success' && products.length === 0 && (
        <p className="notice">No products are available right now.</p>
      )}
      {status === 'success' && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  )
}

export default Menu
