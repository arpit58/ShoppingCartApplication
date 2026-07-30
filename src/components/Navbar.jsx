import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { UserContext } from '../context/UserContext'
import { CartContext } from '../context/CartContext'

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user } = useContext(UserContext)
  const { cart } = useContext(CartContext)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={`app-header ${theme}`}>
      <div>
        <h1>ShopCart</h1>
        <p>Welcome {user.name}</p>
      </div>

      <div className="header-actions">
        <span className="pill">Cart ({cartCount})</span>
        <button type="button" onClick={toggleTheme} className="btn secondary">
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </header>
  )
}

export default Navbar
