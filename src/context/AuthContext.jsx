import React, { createContext, useState, useEffect } from "react";
import { getCurrentUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          console.log('Loading user data...') 
          const response = await getCurrentUser()
          console.log('User loaded:', response.data) 
          setUser(response.data)
        } catch (error) {
          console.error('Failed to load user:', error)
          // Clear invalid token
          logout()
        }
      }
      setLoading(false)
    }

    loadUser()
  }, [token])

  const login = (newToken, userData) => {
    console.log('Saving login data...') 
    console.log('Token:', newToken?.substring(0, 20) + '...') 
    console.log('User:', userData) 
    
    if (!newToken || !userData) {
      console.error('Missing token or user data')
      throw new Error('Invalid login data')
    }
    
    // Save to localStorage
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(userData))
    
    // Update state
    setToken(newToken)
    setUser(userData)
    
    console.log('Login data saved successfully!') 
  }
 
  // Logout: Clears state, storage, and hits backend
  const logout = () => {
    console.log('🚪 Logging out...') // Debug
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    isTeacher: user?.role === 'teacher',
    isStudent: user?.role === 'student'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}