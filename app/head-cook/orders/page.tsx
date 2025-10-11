"use client"

import { ProtectedRoute } from "@/components/protected-route"
import HeadCookDashboard from "@/components/head-cook/head-cook-dashboard"

export default function HeadCookOrdersPage() {
  return (
    <ProtectedRoute allowedRoles={["head-cook"]}>
      <HeadCookDashboard />
    </ProtectedRoute>
  )
}


