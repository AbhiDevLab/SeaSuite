"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { VoyagerDashboard } from "@/components/voyager/voyager-dashboard"

export default function VoyagerPage() {
  return (
    <ProtectedRoute allowedRoles={["voyager"]}>
      <VoyagerDashboard />
    </ProtectedRoute>
  )
}
