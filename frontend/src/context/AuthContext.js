"use client"

import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [loading, setLoading] = useState(true)

  // Set axios default headers
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
      delete axios.defaults.headers.common["Authorization"]
    }
  }, [token])

  // Load user data if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await axios.get("/api/auth/me")
          setUser(res.data.data)
        } catch (err) {
          console.error("Error loading user:", err)
          localStorage.removeItem("token")
          setToken(null)
          setUser(null)
        }
      }
      setLoading(false)
    }

    loadUser()
  }, [token])

  // Register user
  const register = async (userData) => {
    try {
      const res = await axios.post("/api/auth/register", userData)

      if (res.data.success) {
        localStorage.setItem("token", res.data.token)
        setToken(res.data.token)
        setUser(res.data.user)
        return { success: true }
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "Registration failed",
      }
    }
  }

  // Login user
  const login = async (email, password) => {
    try {
      const res = await axios.post("/api/auth/login", { email, password })

      if (res.data.success) {
        localStorage.setItem("token", res.data.token)
        setToken(res.data.token)
        setUser(res.data.user)
        return { success: true }
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "Invalid credentials",
      }
    }
  }

  // Logout user
  const logout = async () => {
    try {
      await axios.post("/api/auth/logout")
    } catch (err) {
      console.error("Error during logout:", err)
    }

    localStorage.removeItem("token")
    setToken(null)
    setUser(null)
  }

  // Update user profile
  const updateUser = (updatedUser) => {
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        register,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
