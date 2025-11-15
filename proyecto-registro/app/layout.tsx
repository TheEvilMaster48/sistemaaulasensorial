import type React from "react"
import type { Metadata } from "next"
import { Outfit } from 'next/font/google'
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Águila Roja - Actividades Sensoriales",
  description: "Aplicación para el registro de actividades sensoriales infantiles",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={outfit.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="actividades-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}