"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle, X } from "lucide-react"

export function FirebaseSetupBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Check if Firebase is configured
    const isConfigured = !!(
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    )

    // Check if user has dismissed the banner
    const dismissed = localStorage.getItem("firebase-setup-dismissed")

    if (!isConfigured && !dismissed) {
      setIsVisible(true)
    }
  }, [])

  const handleDismiss = () => {
    localStorage.setItem("firebase-setup-dismissed", "true")
    setIsDismissed(true)
    setIsVisible(false)
  }

  if (!isVisible || isDismissed) {
    return null
  }

  return (
    <div className="fixed top-4 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 px-4">
      <Alert variant="destructive" className="relative">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Firebase Configuration Required</AlertTitle>
        <AlertDescription className="mt-2">
          <p className="mb-3">
            Firebase environment variables are not configured. Please add them to continue using the application.
          </p>
          <div className="flex flex-col gap-2 text-xs">
            <p className="font-semibold">Required Environment Variables:</p>
            <ul className="list-inside list-disc space-y-1 pl-2">
              <li>NEXT_PUBLIC_FIREBASE_API_KEY</li>
              <li>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN</li>
              <li>NEXT_PUBLIC_FIREBASE_PROJECT_ID</li>
              <li>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET</li>
              <li>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</li>
              <li>NEXT_PUBLIC_FIREBASE_APP_ID</li>
            </ul>
            <p className="mt-2">
              Click the <strong>Gear icon</strong> in the top right → <strong>Environment Variables</strong> to add
              them.
            </p>
          </div>
        </AlertDescription>
        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={handleDismiss}>
          <X className="h-4 w-4" />
        </Button>
      </Alert>
    </div>
  )
}
