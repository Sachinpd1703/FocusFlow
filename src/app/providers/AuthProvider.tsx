//src/app/providers/AuthProvider.tsx
// This file defines the `AuthContext` using React's `createContext` function.
// It specifies the shape of the authentication context, which includes the user information, loading state, 
// authentication status, and a logout function. The context is initialized with `undefined`, 
// and it is expected to be provided by an `AuthProvider` component that will manage the authentication state and logic.
"use client"

import { createContext } from "react"

export interface AuthUser {
  id: string
  name: string
  email: string
  image?: string
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  isAuthenticated: boolean
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)