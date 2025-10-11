"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { t as translate } from "@/lib/i18n"

type I18nContextType = {
  locale: string
  setLocale: (loc: string) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children, defaultLocale = "en" }: { children: React.ReactNode; defaultLocale?: string }) {
  const [locale, setLocale] = useState<string>(defaultLocale)

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem("locale") : null
    if (stored) setLocale(stored)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") window.localStorage.setItem("locale", locale)
  }, [locale])

  const value = useMemo<I18nContextType>(() => ({ locale, setLocale, t: (key) => translate(locale, key) }), [locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}


