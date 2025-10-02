"use client"

import { useAuth } from "@/contexts/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      // Redirect to role-specific dashboard
      switch (user.role) {
        case "voyager":
          router.push("/dashboard/voyager")
          break
        case "admin":
          router.push("/dashboard/admin")
          break
        case "manager":
          router.push("/dashboard/manager")
          break
        case "head-cook":
          router.push("/dashboard/head-cook")
          break
        case "supervisor":
          router.push("/dashboard/supervisor")
          break
      }
    }
  }, [user, router])

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="mt-4 text-muted-foreground">Redirecting to your dashboard...</p>
        </div>
      </div>
    </ProtectedRoute>
  )
}
