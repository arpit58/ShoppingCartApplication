import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { CartContext } from '../context/CartContext'
import CartItem from './CartItem'

function Cart() {
  const { theme } = useContext(ThemeContext)
  const { cart, clearCart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section className={`content-card ${theme}`}>
      <div className="section-heading">
        <h2>Your Cart</h2>
        <p>Review your selected products and checkout with confidence.</p>
      </div>

      {cart.length === 0 ? (
        <p className="empty-state">Your cart is empty right now.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <p>Total : ₹{total.toLocaleString()}</p>
            <div className="summary-actions">
              <button type="button" onClick={clearCart} className="btn secondary">
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart
