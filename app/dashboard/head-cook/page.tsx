"use client"

import { ProtectedRoute } from "@/components/protected-route"
import dynamic from "next/dynamic"
const HeadCookDashboard = dynamic(() => import("@/components/head-cook/head-cook-dashboard").then(m => m.HeadCookDashboard), { ssr: false })

export default function HeadCookPage() {
  return (
    <ProtectedRoute allowedRoles={["head-cook"]}>
      <HeadCookDashboard />
    </ProtectedRoute>
  )
}
