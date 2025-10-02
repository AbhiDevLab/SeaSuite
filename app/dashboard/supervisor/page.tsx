"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { SupervisorDashboard } from "@/components/supervisor/supervisor-dashboard"

export default function SupervisorPage() {
  return (
    <ProtectedRoute allowedRoles={["supervisor"]}>
      <SupervisorDashboard />
    </ProtectedRoute>
  )
}
