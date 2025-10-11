"use client"

import { useState, useEffect } from "react"
import { collection, getDocs, onSnapshot, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { logger } from "@/lib/logger"
import type { MovieBooking, SalonBooking, FitnessBooking, PartyHallBooking } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Ship, LogOut, Film, Scissors, Dumbbell, PartyPopper, Calendar, Clock, Users } from "lucide-react"
import Link from "next/link"

export function ManagerDashboard() {
  const { user, signOut } = useAuth()
  const [movieBookings, setMovieBookings] = useState<MovieBooking[]>([])
  const [salonBookings, setSalonBookings] = useState<SalonBooking[]>([])
  const [fitnessBookings, setFitnessBookings] = useState<FitnessBooking[]>([])
  const [partyHallBookings, setPartyHallBookings] = useState<PartyHallBooking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribes: Array<() => void> = []
    try {
      unsubscribes.push(
        onSnapshot(
          collection(db, "movieBookings"),
          (snap) => {
            setMovieBookings(
              snap.docs
                .map((doc) => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate() || new Date() })) as MovieBooking[]
            )
          }
        )
      )
      unsubscribes.push(
        onSnapshot(
          collection(db, "salonBookings"),
          (snap) => {
            setSalonBookings(
              snap.docs
                .map((doc) => ({
                  id: doc.id,
                  ...doc.data(),
                  appointmentTime: doc.data().appointmentTime?.toDate() || new Date(),
                  createdAt: doc.data().createdAt?.toDate() || new Date(),
                })) as SalonBooking[]
            )
          }
        )
      )
      unsubscribes.push(
        onSnapshot(
          collection(db, "fitnessBookings"),
          (snap) => {
            setFitnessBookings(
              snap.docs
                .map((doc) => ({
                  id: doc.id,
                  ...doc.data(),
                  sessionTime: doc.data().sessionTime?.toDate() || new Date(),
                  createdAt: doc.data().createdAt?.toDate() || new Date(),
                })) as FitnessBooking[]
            )
          }
        )
      )
      unsubscribes.push(
        onSnapshot(
          collection(db, "partyHallBookings"),
          (snap) => {
            setPartyHallBookings(
              snap.docs
                .map((doc) => ({
                  id: doc.id,
                  ...doc.data(),
                  eventDate: doc.data().eventDate?.toDate() || new Date(),
                  createdAt: doc.data().createdAt?.toDate() || new Date(),
                })) as PartyHallBooking[]
            )
          }
        )
      )
    } finally {
      setLoading(false)
    }
    return () => unsubscribes.forEach((u) => u && u())
  }, [])

  const fetchAllBookings = async () => {
    try {
      const [movies, salon, fitness, partyHall] = await Promise.all([
        getDocs(collection(db, "movieBookings")),
        getDocs(collection(db, "salonBookings")),
        getDocs(collection(db, "fitnessBookings")),
        getDocs(collection(db, "partyHallBookings")),
      ])

      setMovieBookings(
        movies.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as MovieBooking[],
      )

      setSalonBookings(
        salon.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          appointmentTime: doc.data().appointmentTime?.toDate() || new Date(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as SalonBooking[],
      )

      setFitnessBookings(
        fitness.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          sessionTime: doc.data().sessionTime?.toDate() || new Date(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as FitnessBooking[],
      )

      setPartyHallBookings(
        partyHall.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          eventDate: doc.data().eventDate?.toDate() || new Date(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as PartyHallBooking[],
      )

      logger.info("Manager fetched all bookings", { userId: user!.id })
    } catch (error: any) {
      logger.error("Failed to fetch bookings", { error: error.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Ship className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold text-primary">Manager Dashboard</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-medium">{user?.name}</p>
              <p className="text-muted-foreground">Manager</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-primary">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">View and monitor all facility bookings</p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Movie Bookings</CardTitle>
              <Film className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{movieBookings.length}</div>
              <p className="text-xs text-muted-foreground">Total reservations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Salon Appointments</CardTitle>
              <Scissors className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{salonBookings.length}</div>
              <p className="text-xs text-muted-foreground">Total appointments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fitness Sessions</CardTitle>
              <Dumbbell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fitnessBookings.length}</div>
              <p className="text-xs text-muted-foreground">Total sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Party Hall Events</CardTitle>
              <PartyPopper className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{partyHallBookings.length}</div>
              <p className="text-xs text-muted-foreground">Total events</p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Tabs */}
        <Tabs defaultValue="movies" className="space-y-4">
          <TabsList>
            <TabsTrigger value="movies">
              <Film className="mr-2 h-4 w-4" />
              Movies
            </TabsTrigger>
            <TabsTrigger value="salon">
              <Scissors className="mr-2 h-4 w-4" />
              Salon
            </TabsTrigger>
            <TabsTrigger value="fitness">
              <Dumbbell className="mr-2 h-4 w-4" />
              Fitness
            </TabsTrigger>
            <TabsTrigger value="party">
              <PartyPopper className="mr-2 h-4 w-4" />
              Party Hall
            </TabsTrigger>
          </TabsList>

          <TabsContent value="movies">
            <Card>
              <CardHeader>
                <CardTitle>Movie Ticket Bookings</CardTitle>
                <CardDescription>All movie reservations</CardDescription>
              </CardHeader>
              <CardContent>
                {movieBookings.length === 0 ? (
                  <p className="text-center text-muted-foreground">No movie bookings yet</p>
                ) : (
                  <div className="space-y-3">
                    {movieBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Film className="h-4 w-4 text-secondary" />
                            <span className="font-medium">{booking.movieTitle}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {booking.showTime}
                            </div>
                            <div>Seats: {(booking.seats || []).join(", ")}</div>
                            <div>${(booking.totalAmount || 0).toFixed(2)}</div>
                          </div>
                        </div>
                        <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="salon">
            <Card>
              <CardHeader>
                <CardTitle>Beauty Salon Appointments</CardTitle>
                <CardDescription>All salon bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {salonBookings.length === 0 ? (
                  <p className="text-center text-muted-foreground">No salon appointments yet</p>
                ) : (
                  <div className="space-y-3">
                    {salonBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Scissors className="h-4 w-4 text-secondary" />
                            <span className="font-medium">{booking.service}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {booking.appointmentTime.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {booking.appointmentTime.toLocaleTimeString()}
                            </div>
                          </div>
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
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fitness">
            <Card>
              <CardHeader>
                <CardTitle>Fitness Center Sessions</CardTitle>
                <CardDescription>All fitness bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {fitnessBookings.length === 0 ? (
                  <p className="text-center text-muted-foreground">No fitness sessions yet</p>
                ) : (
                  <div className="space-y-3">
                    {fitnessBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Dumbbell className="h-4 w-4 text-secondary" />
                            <span className="font-medium">{booking.duration} min session</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {booking.sessionTime.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {booking.sessionTime.toLocaleTimeString()}
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">Equipment: {(booking.equipment || []).join(", ")}</div>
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
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="party">
            <Card>
              <CardHeader>
                <CardTitle>Party Hall Reservations</CardTitle>
                <CardDescription>All party hall bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {partyHallBookings.length === 0 ? (
                  <p className="text-center text-muted-foreground">No party hall reservations yet</p>
                ) : (
                  <div className="space-y-3">
                    {partyHallBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <PartyPopper className="h-4 w-4 text-secondary" />
                            <span className="font-medium capitalize">{(booking.hallType || '').replace("-", " ")}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {booking.eventDate.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {booking.guestCount} guests
                            </div>
                          </div>
                          {booking.specialRequests && (
                            <div className="text-xs text-muted-foreground">
                              Special requests: {booking.specialRequests}
                            </div>
                          )}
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
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
