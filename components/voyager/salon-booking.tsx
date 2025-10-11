"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, query, where, onSnapshot, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { logger } from "@/lib/logger"
import type { SalonBooking as SalonBookingType } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Scissors, Calendar, Clock } from "lucide-react"

const SERVICES = [
  { id: "haircut", name: "Haircut & Styling", duration: 60, price: 50 },
  { id: "facial", name: "Facial Treatment", duration: 90, price: 80 },
  { id: "manicure", name: "Manicure & Pedicure", duration: 75, price: 60 },
  { id: "massage", name: "Relaxation Massage", duration: 60, price: 70 },
  { id: "makeup", name: "Professional Makeup", duration: 45, price: 55 },
]

export function SalonBooking() {
  const [selectedService, setSelectedService] = useState("")
  const [appointmentDate, setAppointmentDate] = useState("")
  const [appointmentTime, setAppointmentTime] = useState("")
  const [bookings, setBookings] = useState<SalonBookingType[]>([])
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const unsubscribe = subscribeBookings()
    return () => unsubscribe && unsubscribe()
  }, [])

  const subscribeBookings = () => {
    try {
      const qy = query(
        collection(db, "salonBookings"),
        where("voyagerId", "==", user!.id),
        orderBy("createdAt", "desc")
      )
      return onSnapshot(qy, (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          appointmentTime: d.data().appointmentTime?.toDate?.() || new Date(),
          createdAt: d.data().createdAt?.toDate?.() || new Date(),
        })) as SalonBookingType[]
        setBookings(data)
      })
    } catch (error: any) {
      logger.error("Failed to subscribe salon bookings", { error: error.message })
      return () => {}
    }
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedService || !appointmentDate || !appointmentTime) {
      toast({
        title: "Incomplete booking",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const service = SERVICES.find((s) => s.id === selectedService)!
      const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`)

      const bookingData = {
        voyagerId: user!.id,
        service: service.name,
        appointmentTime: appointmentDateTime,
        status: "confirmed" as const,
        createdAt: new Date(),
      }

      const docRef = await addDoc(collection(db, "salonBookings"), bookingData)
      logger.logBookingMade(user!.id, "salon", docRef.id)

      toast({
        title: "Booking confirmed",
        description: `Your ${service.name} appointment has been booked`,
      })

      setSelectedService("")
      setAppointmentDate("")
      setAppointmentTime("")

      // Notify manager role
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toRole: "manager",
            title: "New salon appointment",
            body: `${user!.name || user!.email} booked ${service.name}`,
            metadata: { bookingId: docRef.id },
          }),
        })
      } catch (e) {}
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to book appointment",
        variant: "destructive",
      })
      logger.error("Failed to book salon appointment", { error: error.message })
    } finally {
      setLoading(false)
    }
  }

  const selectedServiceData = SERVICES.find((s) => s.id === selectedService)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold">Beauty Salon Booking</h2>
        <p className="text-muted-foreground">Book your beauty salon appointments</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Book Your Appointment</CardTitle>
              <CardDescription>Choose your service and preferred time</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-6">
                {/* Service Selection */}
                <div className="space-y-2">
                  <Label htmlFor="service">Select Service</Label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          {service.name} - ${service.price} ({service.duration} min)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <Label htmlFor="date">Appointment Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <Label htmlFor="time">Appointment Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={appointmentTime}
                    onChange={(e) => setAppointmentTime(e.target.value)}
                    required
                  />
                </div>

                {/* Service Details */}
                {selectedServiceData && (
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 font-medium">Service Details</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>{selectedServiceData.duration} minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price:</span>
                        <span className="font-medium text-foreground">${selectedServiceData.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Booking..." : "Confirm Booking"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Bookings History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Your Appointments</CardTitle>
              <CardDescription>Upcoming & past bookings</CardDescription>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">No appointments yet</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="rounded-lg border p-3">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Scissors className="h-4 w-4 text-secondary" />
                          <span className="font-medium">{booking.service}</span>
                        </div>
                        <Badge
                          variant={
                            booking.status === "confirmed"
                              ? "default"
                              : booking.status === "completed"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{booking.appointmentTime.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{booking.appointmentTime.toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
