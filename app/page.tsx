"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Anchor, Waves } from "lucide-react";
import { FirebaseSetupBanner } from "@/components/firebase-setup-banner";

import FAShipIcon from "@/components/ui/fa-ship";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function ThemeLogo() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted)
    return (
      <FAShipIcon
        className="w-9 h-9 rounded-full shadow-lg p-1 text-blue-500 dark:text-cyan-400"
        size="lg"
      />
    );
  const isDark = theme === "dark" || resolvedTheme === "dark";
  return (
    <FAShipIcon
      className={`w-9 h-9 rounded-full shadow-lg p-1 ${
        isDark ? "text-cyan-400 bg-zinc-900" : "text-blue-500 bg-white"
      }`}
      size="lg"
    />
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 transition-colors">
      <FirebaseSetupBanner />

      {/* Header */}
      <header className="border-b bg-white/70 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <ThemeLogo />
            <span className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white drop-shadow-sm">
              SeaSuite
            </span>
          </div>
          <div className="flex gap-2">
            <Link href="/auth/signin">
              <Button
                variant="outline"
                className="rounded-full px-6 font-semibold shadow hover:shadow-lg transition"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="rounded-full px-6 font-semibold shadow bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 transition">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white/70 dark:bg-zinc-900/70 shadow-xl p-10 backdrop-blur-md">
          <div className="mb-6 flex justify-center">
            <Anchor className="h-20 w-20 text-blue-500 dark:text-cyan-400 drop-shadow" />
          </div>
          <h1 className="mb-6 text-5xl font-extrabold text-balance text-zinc-900 dark:text-white drop-shadow">
            Welcome Aboard
          </h1>
          <p className="mb-8 text-xl text-zinc-700 dark:text-zinc-200 text-pretty leading-relaxed">
            Your comprehensive cruise ship operations platform. Manage orders,
            bookings, and facilities with ease.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold shadow hover:from-blue-600 hover:to-cyan-600 transition"
              >
                Get Started
                <Waves className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/signin">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-bold shadow px-6 hover:shadow-lg transition"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-extrabold text-zinc-900 dark:text-white drop-shadow">
          System Features
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Voyager Services</CardTitle>
              <CardDescription>
                Order catering, stationery, and book facilities
              </CardDescription>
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
              <CardDescription>
                Manage inventory and user registrations
              </CardDescription>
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
              <CardDescription>
                Specialized views for different roles
              </CardDescription>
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
  );
}
