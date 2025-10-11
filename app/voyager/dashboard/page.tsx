"use client"

import { ProtectedRoute } from "@/components/protected-route"
import dynamic from "next/dynamic"
const VoyagerDashboard = dynamic(() => import("@/components/voyager/voyager-dashboard"), { ssr: false })
const DeckMap = dynamic(() => import("@/components/map/deck-map"), { ssr: false })
const WeatherWidget = dynamic(() => import("@/components/weather-widget"), { ssr: false })

export default function VoyagerDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["voyager"]}>
      <div className="space-y-6 p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <DeckMap />
          </div>
          <WeatherWidget />
        </div>
        <VoyagerDashboard />
      </div>
    </ProtectedRoute>
  )
}


