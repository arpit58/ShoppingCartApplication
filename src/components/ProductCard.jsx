import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { CartContext } from '../context/CartContext'

function ProductCard({ product }) {
  const { theme } = useContext(ThemeContext)
  const { addToCart } = useContext(CartContext)

  return (
    <article className={`product-card ${theme}`}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">₹{product.price.toLocaleString()}</p>
      <button type="button" onClick={() => addToCart(product)} className="btn primary">
        Add To Cart
      </button>
    </article>
  )
}

export default ProductCard
