import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { UserContext } from '../context/UserContext'

function Sidebar() {
  const { theme } = useContext(ThemeContext)
  const { user } = useContext(UserContext)

  return (
    <aside className={`sidebar ${theme}`}>
      <h2>Menu</h2>
      <ul>
        <li>Home</li>
        <li>Products</li>
        <li>Orders</li>
        <li>Profile</li>
      </ul>

      <div className="sidebar-user">
        <p>Logged In</p>
        <strong>{user.name}</strong>
      </div>
    </aside>
  )
}

export default Sidebar
