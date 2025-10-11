import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import NotificationsBell from "@/components/notifications-bell"
import LanguageSwitcher from "@/components/language-switcher"
import { I18nProvider } from "@/contexts/i18n-context"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import Link from "next/link"
import Image from "next/image"
import "./globals.css"
import FAShipIcon from "@/components/ui/fa-ship"
// Simple SVG Ship Icon (reliable, no external dependency)
function ShipLogo({ className = "w-8 h-8" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 20c0 .552.895 1 2 1h14c1.105 0 2-.448 2-1v-2c0-.552-.895-1-2-1H5c-1.105 0-2 .448-2 1v2Zm2-3h14V7.236c0-.53-.21-1.04-.586-1.414l-5.657-5.657a2 2 0 0 0-2.828 0L3.586 5.822A2 2 0 0 0 3 7.236V17Zm7-13.414L18.414 7H5.586L12 3.586Z" fill="currentColor"/>
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Cruise Ship Management System",
  description: "Professional cruise ship operations management platform",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}> 
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Suspense fallback={<div>Loading...</div>}>
            <AuthProvider>
              <I18nProvider>
                <div className="min-h-screen">
                  <div className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="mx-auto flex h-12 max-w-screen-2xl items-center justify-between gap-3 px-4">
                      <Link href="/" className="flex items-center gap-2 group" aria-label="SeaSuite Home">
                        <ShipLogo className="w-8 h-8 text-blue-500 dark:text-cyan-400 transition-transform group-hover:scale-110" />
                        <span className="text-xl font-bold text-primary tracking-tight transition-colors group-hover:text-blue-600 dark:group-hover:text-cyan-400">SeaSuite</span>
                      </Link>
                      <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <LanguageSwitcher />
                        <NotificationsBell />
                      </div>
                    </div>
                  </div>
                  {children}
                </div>
                <Toaster />
              </I18nProvider>
            </AuthProvider>
          </Suspense>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
