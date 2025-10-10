"use client"

import { ProtectedRoute } from "@/components/protected-route"
import dynamic from "next/dynamic"
const ManagerDashboard = dynamic(() => import("@/components/manager/manager-dashboard").then(m => m.ManagerDashboard), { ssr: false })

export default function ManagerPage() {
  return (
    <ProtectedRoute allowedRoles={["manager"]}>
      <ManagerDashboard />
    </ProtectedRoute>
  )
}
