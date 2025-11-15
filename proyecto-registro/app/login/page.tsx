"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { TabletFrame } from "@/components/tablet-frame"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { cookieService } from "@/lib/cookies"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // En un entorno real, aquí se haría una petición al servidor
      // Por ahora, simulamos un inicio de sesión exitoso
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Guardar el usuario en cookies
      cookieService.set("usuarioActual", "Santiago Dominguez")

      toast({
        title: "Inicio de sesión exitoso",
        description: "Bienvenido al sistema de registro de actividades",
      })

      // Redirigir a la página principal
      router.push("/")
    } catch (error) {
      console.error("Error al iniciar sesión:", error)
      toast({
        title: "Error al iniciar sesión",
        description: "Credenciales incorrectas. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center p-4">
      <TabletFrame>
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-auto p-4 glass-effect flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-md w-full"
            >
              <Card className="glass-card shadow-xl">
                <CardHeader className="card-header-gradient text-center">
                  <div className="mx-auto mb-2 bg-white rounded-full p-2 w-16 h-16 flex items-center justify-center">
                    <Image
                      src="/placeholder.svg?height=50&width=50&query=logo"
                      alt="Logo"
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                  </div>
                  <CardTitle>Águila Roja</CardTitle>
                  <CardDescription className="text-white/90">
                    Sistema de Registro de Actividades Sensoriales
                  </CardDescription>
                </CardHeader>
                <CardContent className="card-content">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo Electrónico</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="correo@ejemplo.com"
                        className="input-modern"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Contraseña</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="input-modern"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </form>
                </CardContent>
                <CardFooter className="flex justify-between bg-white/50 dark:bg-black/20 rounded-b-xl">
                  <Button
                    variant="outline"
                    className="btn-outline-modern"
                    disabled={isLoading}
                  >
                    Registrarse
                  </Button>
                  <Button
                    type="submit"
                    className="btn-primary-gradient"
                    disabled={isLoading}
                    onClick={handleLogin}
                  >
                    {isLoading ? (
                      <>
                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                        Cargando...
                      </>
                    ) : (
                      "Iniciar Sesión"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>
        <Toaster />
      </TabletFrame>
    </main>
  )
}