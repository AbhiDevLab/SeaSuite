"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { ManagerDashboard } from "@/components/manager/manager-dashboard"

export default function ManagerFitnessPage() {
  return (
    <ProtectedRoute allowedRoles={["manager"]}>
      <ManagerDashboard view="fitness" />
    </ProtectedRoute>
  )
}


