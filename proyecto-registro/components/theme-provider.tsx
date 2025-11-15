"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"
import { cookieService } from "@/lib/cookies"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = React.useState(false)

  // Asegurarse de que el componente está montado para evitar problemas de hidratación
  React.useEffect(() => {
    setMounted(true)

    // Recuperar el tema guardado en cookies
    const savedTheme = cookieService.get("theme")
    if (savedTheme && props.defaultTheme !== savedTheme) {
      // Si hay un tema guardado y es diferente al predeterminado, actualizarlo
      document.documentElement.setAttribute("data-theme", savedTheme)
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }
  }, [props.defaultTheme])

  if (!mounted) {
    return <>{children}</>
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}