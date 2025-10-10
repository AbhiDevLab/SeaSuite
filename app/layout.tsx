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
import "./globals.css"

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
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <AuthProvider>
            <I18nProvider>
              <div className="min-h-screen">
                <div className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                  <div className="mx-auto flex h-12 max-w-screen-2xl items-center justify-end gap-3 px-4">
                    <LanguageSwitcher />
                    <NotificationsBell />
                  </div>
                </div>
                {children}
              </div>
              <Toaster />
            </I18nProvider>
          </AuthProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
