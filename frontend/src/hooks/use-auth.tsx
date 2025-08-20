"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  username: string
  email: string
  first_name: string
  last_name: string
  role: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isLoading: boolean
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Verificar se há tokens salvos
    const savedAccessToken = localStorage.getItem("access_token") || sessionStorage.getItem("access_token")
    const savedRefreshToken = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token")
    const savedUser = localStorage.getItem("auth_user") || sessionStorage.getItem("auth_user")

    if (savedAccessToken && savedRefreshToken && savedUser) {
      try {
        setAccessToken(savedAccessToken)
        setRefreshToken(savedRefreshToken)
        setUser(JSON.parse(savedUser))
        // Verificar se o token ainda é válido
        validateToken(savedAccessToken)
      } catch (error) {
        console.error("Erro ao carregar dados de autenticação:", error)
        logout()
      }
    }
    setIsLoading(false)
  }, [])

  const validateToken = async (token: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/profile/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Token inválido")
      }

      const data = await response.json()
      setUser(data.user)
    } catch (error) {
      console.error("Token inválido:", error)
      // Tentar renovar o token
      await refreshAccessToken()
    }
  }

  const refreshAccessToken = async () => {
    const savedRefreshToken = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token")

    if (!savedRefreshToken) {
      logout()
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh: savedRefreshToken,
        }),
      })

      if (!response.ok) {
        throw new Error("Erro ao renovar token")
      }

      const data = await response.json()
      const storage = localStorage.getItem("access_token") ? localStorage : sessionStorage

      setAccessToken(data.access)
      storage.setItem("access_token", data.access)

      return data.access
    } catch (error) {
      console.error("Erro ao renovar token:", error)
      logout()
    }
  }

  const login = async (email: string, password: string, rememberMe = false) => {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Erro ao fazer login")
    }

    setAccessToken(data.access)
    setRefreshToken(data.refresh)
    setUser(data.user)

    // Salvar no localStorage ou sessionStorage baseado na opção "lembrar de mim"
    const storage = rememberMe ? localStorage : sessionStorage
    storage.setItem("access_token", data.access)
    storage.setItem("refresh_token", data.refresh)
    storage.setItem("auth_user", JSON.stringify(data.user))

    // Limpar do outro storage se existir
    const otherStorage = rememberMe ? sessionStorage : localStorage
    otherStorage.removeItem("access_token")
    otherStorage.removeItem("refresh_token")
    otherStorage.removeItem("auth_user")
  }

  const logout = async () => {
    try {
      const savedRefreshToken = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token")

      if (savedRefreshToken) {
        await fetch(`${API_BASE_URL}/auth/logout/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            refresh: savedRefreshToken,
          }),
        })
      }
    } catch (error) {
      console.error("Erro ao fazer logout:", error)
    } finally {
      setAccessToken(null)
      setRefreshToken(null)
      setUser(null)
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      localStorage.removeItem("auth_user")
      sessionStorage.removeItem("access_token")
      sessionStorage.removeItem("refresh_token")
      sessionStorage.removeItem("auth_user")
      router.push("/login")
    }
  }

  const value = {
    user,
    accessToken,
    refreshToken,
    isLoading,
    login,
    logout,
    isAuthenticated: !!accessToken && !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  }
  return context
}
  