import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { CartContext } from '../context/CartContext'

function CartItem({ item }) {
  const { theme } = useContext(ThemeContext)
  const { removeFromCart } = useContext(CartContext)

  return (
    <div className={`cart-item ${theme}`}>
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>₹{item.price.toLocaleString()}</p>
        <p>Qty: {item.quantity}</p>
      </div>
      <button type="button" onClick={() => removeFromCart(item.id)} className="btn danger">
        Remove
      </button>
    </div>
  )
}

export default CartItem
