"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { useEffect, useState } from "react"
import { collection, getCountFromServer } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminAnalyticsPage() {
  const [metrics, setMetrics] = useState({ orders: 0, bookings: 0, users: 0 })

  useEffect(() => {
    ;(async () => {
      const ordersSnap = await getCountFromServer(collection(db, "cateringOrders"))
      const orders2Snap = await getCountFromServer(collection(db, "stationeryOrders"))
      const bookingsSnap = await Promise.all([
        getCountFromServer(collection(db, "movieBookings")),
        getCountFromServer(collection(db, "salonBookings")),
        getCountFromServer(collection(db, "fitnessBookings")),
        getCountFromServer(collection(db, "partyHallBookings")),
      ])
      const usersSnap = await getCountFromServer(collection(db, "users"))
      setMetrics({
        orders: ordersSnap.data().count + orders2Snap.data().count,
        bookings: bookingsSnap.reduce((a, b) => a + b.data().count, 0),
        users: usersSnap.data().count,
      })
    })()
  }, [])

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="grid gap-4 p-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Orders</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{metrics.orders}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Bookings</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{metrics.bookings}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{metrics.users}</CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  )
}


