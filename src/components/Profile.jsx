import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { UserContext } from '../context/UserContext'
import { CartContext } from '../context/CartContext'

function Profile() {
  const { theme } = useContext(ThemeContext)
  const { user, updateName } = useContext(UserContext)
  const { cart } = useContext(CartContext)

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className={`content-card ${theme}`}>
      <div className="section-heading">
        <h2>User Profile</h2>
        <p>All your account details update instantly through Context.</p>
      </div>

      <div className="profile-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Current Theme:</strong> {theme}</p>
        <p><strong>Total Cart Items:</strong> {totalItems}</p>
        <button type="button" onClick={updateName} className="btn primary">
          Update Name
        </button>
      </div>
    </section>
  )
}

export default Profile
