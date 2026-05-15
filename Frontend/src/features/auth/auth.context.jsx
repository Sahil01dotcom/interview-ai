import { createContext, useState, useContext } from "react"
import { login } from "./services/auth.api"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // ✅ ADD THIS FUNCTION
  const handleLogin = async ({ email, password }) => {
    try {
      setLoading(true)

      const data = await login({ email, password })

      if (data) {
        setUser(data.user)
      }

    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      loading,
      setLoading,
      handleLogin   // ✅ IMPORTANT
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// ✅ Hook (already correct)
export const useAuth = () => {
  return useContext(AuthContext)
}