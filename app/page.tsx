import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Ship, Anchor, Waves } from "lucide-react"
import { FirebaseSetupBanner } from "@/components/firebase-setup-banner"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <FirebaseSetupBanner />

      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Ship className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold text-primary">Cruise Ship Management</span>
          </div>
          <div className="flex gap-2">
            <Link href="/auth/signin">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex justify-center">
            <Anchor className="h-20 w-20 text-secondary" />
          </div>
          <h1 className="mb-6 text-5xl font-bold text-balance text-primary">Welcome Aboard</h1>
          <p className="mb-8 text-xl text-muted-foreground text-pretty leading-relaxed">
            Your comprehensive cruise ship operations platform. Manage orders, bookings, and facilities with ease.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2">
                Get Started
                <Waves className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/signin">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold text-primary">System Features</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Voyager Services</CardTitle>
              <CardDescription>Order catering, stationery, and book facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Catering & Stationery Orders</li>
                <li>• Movie Ticket Bookings</li>
                <li>• Beauty Salon Appointments</li>
                <li>• Fitness Center Sessions</li>
                <li>• Party Hall Reservations</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Admin Control</CardTitle>
              <CardDescription>Manage inventory and user registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Add/Edit/Delete Items</li>
                <li>• Maintain Menu Items</li>
                <li>• Voyager Registration</li>
                <li>• System Configuration</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Staff Dashboards</CardTitle>
              <CardDescription>Specialized views for different roles</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Manager: View All Bookings</li>
                <li>• Head-Cook: Catering Orders</li>
                <li>• Supervisor: Stationery Orders</li>
                <li>• Real-time Updates</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Cruise Ship Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
