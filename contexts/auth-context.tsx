"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { auth, db } from "@/lib/firebase"
import type { User, UserRole } from "@/types"
import { logger } from "@/lib/logger"

interface AuthContextType {
  user: User | null
  firebaseUser: FirebaseUser | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    voyagerId?: string,
    locale?: string
  ) => Promise<void>
  signOut: () => Promise<void>
  isFirebaseConfigured: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [isFirebaseConfigured, setIsFirebaseConfigured] = useState(false)

  useEffect(() => {
    if (!auth || !db) {
      logger.error("Firebase not configured", { message: "Missing Firebase environment variables" })
      setIsFirebaseConfigured(false)
      setLoading(false)
      return
    }

    setIsFirebaseConfigured(true)

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch user data from Firestore
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid))
          if (userDoc.exists()) {
            const userData = userDoc.data()
            setUser({
              id: firebaseUser.uid,
              email: firebaseUser.email!,
              role: userData.role,
              name: userData.name,
              createdAt: userData.createdAt?.toDate() || new Date(),
              voyagerId: userData.voyagerId,
              locale: userData.locale,
            })
            setFirebaseUser(firebaseUser)
            logger.info("User authenticated", { userId: firebaseUser.uid, role: userData.role })
          }
        } catch (error: any) {
          logger.error("Failed to fetch user data", { error: error.message })
        }
      } else {
        setUser(null)
        setFirebaseUser(null)
      }
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!auth) {
      throw new Error("Firebase is not configured. Please add Firebase environment variables.")
    }

    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      logger.logUserAction(result.user.uid, "SIGN_IN", { email })
    } catch (error: any) {
      logger.error("Sign in failed", { email, error: error.message })
      throw error
    }
  }

  const signUp = async (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    voyagerId?: string,
    locale?: string
  ) => {
    if (!auth || !db) {
      throw new Error("Firebase is not configured. Please add Firebase environment variables.")
    }

    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)

      // Create user document in Firestore
      await setDoc(doc(db, "users", result.user.uid), {
        email,
        name,
        role,
        createdAt: new Date(),
        voyagerId: voyagerId || null,
        locale: locale || "en",
      })

      logger.logUserAction(result.user.uid, "SIGN_UP", { email, role })
    } catch (error: any) {
      logger.error("Sign up failed", { email, error: error.message })
      throw error
    }
  }

  const signOut = async () => {
    if (!auth) {
      throw new Error("Firebase is not configured. Please add Firebase environment variables.")
    }

    try {
      if (user) {
        logger.logUserAction(user.id, "SIGN_OUT")
      }
      await firebaseSignOut(auth)
    } catch (error: any) {
      logger.error("Sign out failed", { error: error.message })
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, signIn, signUp, signOut, isFirebaseConfigured }}>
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
