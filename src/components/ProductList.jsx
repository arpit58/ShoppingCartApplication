import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { CartContext } from '../context/CartContext'

const products = [
  {
    id: 1,
    name: 'Dell Inspiron Laptop',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Samsung Galaxy Smartphone',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'boAt Rockerz Headphones',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=600&q=80',
  },
]

function ProductList() {
  const { theme } = useContext(ThemeContext)
  const { addToCart } = useContext(CartContext)

  return (
    <section className={`content-card ${theme}`}>
      <div className="section-heading">
        <h2>Featured Products</h2>
        <p>Shop the latest Indian gadgets at great prices.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article key={product.id} className={`product-card ${theme}`}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">₹{product.price.toLocaleString()}</p>
            <button type="button" onClick={() => addToCart(product)} className="btn primary">
              Add To Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductList
