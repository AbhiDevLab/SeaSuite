"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { Ship, LogOut, Utensils, Package, Film, Scissors, Dumbbell, PartyPopper } from "lucide-react"
import { CateringOrdering } from "./catering-ordering"
import { StationeryOrdering } from "./stationery-ordering"
import { MovieBooking } from "./movie-booking"
import { SalonBooking } from "./salon-booking"
import { FitnessBooking } from "./fitness-booking"
import { PartyHallBooking } from "./party-hall-booking"
import Link from "next/link"

export function VoyagerDashboard() {
  const { user, signOut } = useAuth()
  const [activeTab, setActiveTab] = useState("catering")

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Ship className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold text-primary">Voyager Portal</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-medium">{user?.name}</p>
              <p className="text-muted-foreground">Voyager</p>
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
          <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-2 text-3xl font-bold text-primary">
            Welcome Aboard, {user?.name}
          </motion.h1>
          <p className="text-muted-foreground">Order items and book facilities for your cruise experience</p>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("catering")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Catering</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Order food & drinks</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("stationery")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Stationery</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Order gifts & books</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("movies")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Movies</CardTitle>
              <Film className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Book tickets</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("salon")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Salon</CardTitle>
              <Scissors className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Book appointment</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("fitness")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fitness</CardTitle>
              <Dumbbell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Book session</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-colors hover:bg-accent" onClick={() => setActiveTab("party")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Party Hall</CardTitle>
              <PartyPopper className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Reserve hall</div>
            </CardContent>
          </Card>
        </div>

        {/* Services Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
            <TabsTrigger value="catering">
              <Utensils className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Catering</span>
            </TabsTrigger>
            <TabsTrigger value="stationery">
              <Package className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Stationery</span>
            </TabsTrigger>
            <TabsTrigger value="movies">
              <Film className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Movies</span>
            </TabsTrigger>
            <TabsTrigger value="salon">
              <Scissors className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Salon</span>
            </TabsTrigger>
            <TabsTrigger value="fitness">
              <Dumbbell className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Fitness</span>
            </TabsTrigger>
            <TabsTrigger value="party">
              <PartyPopper className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Party</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="catering">
            <CateringOrdering />
          </TabsContent>

          <TabsContent value="stationery">
            <StationeryOrdering />
          </TabsContent>

          <TabsContent value="movies">
            <MovieBooking />
          </TabsContent>

          <TabsContent value="salon">
            <SalonBooking />
          </TabsContent>

          <TabsContent value="fitness">
            <FitnessBooking />
          </TabsContent>

          <TabsContent value="party">
            <PartyHallBooking />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
