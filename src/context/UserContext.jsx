import { createContext, useState } from 'react'

const UserContext = createContext()

function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Arjun Sharma',
    email: 'arjun.sharma@gmail.com',
    role: 'Administrator',
  })

  const updateName = () => {
    setUser((currentUser) => ({
      ...currentUser,
      name: currentUser.name === 'Arjun Sharma' ? 'Priya Verma' : 'Arjun Sharma',
    }))
  }

  return (
    <UserContext.Provider value={{ user, updateName }}>
      {children}
    </UserContext.Provider>
  )
}

export { UserContext, UserProvider }
