import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { UserContext } from '../context/UserContext'
import { CartContext } from '../context/CartContext'

function Footer() {
  const { theme } = useContext(ThemeContext)
  const { user } = useContext(UserContext)
  const { cart } = useContext(CartContext)

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <footer className={`app-footer ${theme}`}>
      <p>Current Theme: {theme}</p>
      <p>Logged User: {user.name}</p>
      <p>Cart Items: {totalItems}</p>
    </footer>
  )
}

export default Footer
