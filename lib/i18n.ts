export type Messages = Record<string, string>

export const messages: Record<string, Messages> = {
  en: {
    greeting: "Welcome",
    signOut: "Sign Out",
  },
  es: {
    greeting: "Bienvenido",
    signOut: "Cerrar sesión",
  },
  fr: {
    greeting: "Bienvenue",
    signOut: "Se déconnecter",
  },
}

export function t(locale: string | undefined, key: string) {
  const loc = (locale || "en").split("-")[0]
  return messages[loc]?.[key] || messages.en[key] || key
}


