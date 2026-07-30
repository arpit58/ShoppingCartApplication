import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import Profile from './components/Profile'
import Footer from './components/Footer'
import { ThemeProvider } from './context/ThemeContext'
import { UserProvider } from './context/UserContext'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <div className="app-shell">
            <Navbar />

            <div className="layout">
              <Sidebar />

              <main className="main-content">
                <ProductList />
                <Cart />
                <Profile />
              </main>
            </div>

            <Footer />
          </div>
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App
