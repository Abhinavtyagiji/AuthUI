import React, { createContext, useState, useEffect, useContext } from 'react'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('authUser')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Simulate login - check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    )

    if (foundUser) {
      const userData = {
        email: foundUser.email,
        name: foundUser.name,
      }
      localStorage.setItem('authUser', JSON.stringify(userData))
      setUser(userData)
      return { success: true }
    } else {
      return { success: false, error: 'Invalid email or password' }
    }
  }

  const signup = (name, email, password) => {
    // Simulate signup - store user in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      return { success: false, error: 'Email already registered' }
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In real app, this would be hashed
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    // Auto-login after signup
    const userData = {
      email: newUser.email,
      name: newUser.name,
    }
    localStorage.setItem('authUser', JSON.stringify(userData))
    setUser(userData)

    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('authUser')
    setUser(null)
  }

  const resetPassword = (email) => {
    // Simulate password reset - just check if email exists
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const foundUser = users.find((u) => u.email === email)

    if (foundUser) {
      // In a real app, you'd send an email here
      return { success: true, message: 'Password reset instructions sent to your email' }
    } else {
      return { success: false, error: 'Email not found' }
    }
  }

  const value = {
    user,
    login,
    signup,
    logout,
    resetPassword,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

