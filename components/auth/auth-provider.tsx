"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface User {
  id: string
  email: string
  country: string | null
  favorites: string[]
  profile: {
    firstName: string
    lastName: string
    phone: string
    university: string
    studyYear: string
    budget: { min: number; max: number }
    preferences: {
      roommates: boolean
      pets: boolean
      smoking: boolean
      furniture: boolean
      internet: boolean
    }
    avatar?: string
  }
  searchHistory: string[]
  viewedListings: string[]
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string) => Promise<boolean>
  logout: () => void
  setCountry: (country: string) => void
  updateCountry: (country: string) => void
  addToFavorites: (listingId: string) => void
  removeFromFavorites: (listingId: string) => void
  isFavorite: (listingId: string) => boolean
  updateProfile: (profileData: Partial<User["profile"]>) => void
  addToSearchHistory: (query: string) => void
  addToViewedListings: (listingId: string) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("student-housing-user")
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      const completeUser: User = {
        ...parsedUser,
        profile: parsedUser.profile || {
          firstName: "",
          lastName: "",
          phone: "",
          university: "",
          studyYear: "",
          budget: { min: 200, max: 1000 },
          preferences: {
            roommates: false,
            pets: false,
            smoking: false,
            furniture: false,
            internet: true,
          },
        },
        searchHistory: parsedUser.searchHistory || [],
        viewedListings: parsedUser.viewedListings || [],
      }
      setUser(completeUser)
    }
    setIsLoading(false)
  }, [])

  const saveUser = (userData: User) => {
    setUser(userData)
    localStorage.setItem("student-housing-user", JSON.stringify(userData))
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in real app this would be API call
    if (email && password.length >= 6) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        country: null,
        favorites: [],
        profile: {
          firstName: "",
          lastName: "",
          phone: "",
          university: "",
          studyYear: "",
          budget: { min: 200, max: 1000 },
          preferences: {
            roommates: false,
            pets: false,
            smoking: false,
            furniture: false,
            internet: true,
          },
        },
        searchHistory: [],
        viewedListings: [],
      }
      saveUser(newUser)
      return true
    }
    return false
  }

  const register = async (email: string, password: string): Promise<boolean> => {
    // Mock registration
    return login(email, password)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("student-housing-user")
  }

  const setCountry = (country: string) => {
    if (user) {
      const updatedUser = { ...user, country }
      saveUser(updatedUser)
    }
  }

  const updateCountry = (country: string) => {
    if (user) {
      const updatedUser = { ...user, country }
      saveUser(updatedUser)
    }
  }

  const addToFavorites = (listingId: string) => {
    if (user && !user.favorites.includes(listingId)) {
      const updatedUser = {
        ...user,
        favorites: [...user.favorites, listingId],
      }
      saveUser(updatedUser)
    }
  }

  const removeFromFavorites = (listingId: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        favorites: user.favorites.filter((id) => id !== listingId),
      }
      saveUser(updatedUser)
    }
  }

  const isFavorite = (listingId: string): boolean => {
    return user?.favorites.includes(listingId) || false
  }

  const updateProfile = (profileData: Partial<User["profile"]>) => {
    if (user) {
      const updatedUser = {
        ...user,
        profile: { ...user.profile, ...profileData },
      }
      saveUser(updatedUser)
    }
  }

  const addToSearchHistory = (query: string) => {
    if (user && query.trim()) {
      const updatedHistory = [query, ...user.searchHistory.filter((q) => q !== query)].slice(0, 10)
      const updatedUser = {
        ...user,
        searchHistory: updatedHistory,
      }
      saveUser(updatedUser)
    }
  }

  const addToViewedListings = (listingId: string) => {
    if (user && !user.viewedListings.includes(listingId)) {
      const updatedUser = {
        ...user,
        viewedListings: [listingId, ...user.viewedListings].slice(0, 20),
      }
      saveUser(updatedUser)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        setCountry,
        updateCountry,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        updateProfile,
        addToSearchHistory,
        addToViewedListings,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
