"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ComponentProps } from "react"
import { cookieService } from "@/lib/cookies"

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)

    const savedTheme = cookieService.get("theme")
    if (savedTheme && props.defaultTheme !== savedTheme) {
      document.documentElement.setAttribute("data-theme", savedTheme)
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }
  }, [props.defaultTheme])

  if (!mounted) {
    return <>{children}</>
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}