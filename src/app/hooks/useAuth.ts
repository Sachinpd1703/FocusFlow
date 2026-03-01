//src/app/hooks/useAuth.ts
// This file defines a custom React hook called `useAuth` that provides access to the authentication context. It uses the `useContext` hook to access the `AuthContext` defined in the `AuthProvider`. If the context is not available (i.e., if `useAuth` is used outside of an `AuthProvider`), it throws an error to ensure that the hook is used correctly.
"use client"

import { useContext } from "react"
import { AuthContext } from "../providers/AuthProvider"

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }

  return context
}