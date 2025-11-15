"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Battery, Wifi, Signal, Moon, Sun, Database, User, Info } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TabletFrame } from "@/components/tablet-frame"
import { NavbarInferior } from "@/components/navbar-inferior"
import { Toaster } from "@/components/ui/toaster"
import { useTheme } from "next-themes"
import { cookieService } from "@/lib/cookies"

export default function AjustesPage() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<string | null>(null)
  const [cargando, setCargando] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Verificar si el usuario ha iniciado sesión
  useEffect(() => {
    const usuarioGuardado = cookieService.get("usuarioActual")

    // Simular carga
    setTimeout(() => {
      if (!usuarioGuardado) {
        router.push("/login")
        return
      }

      setUsuario(usuarioGuardado)
      setCargando(false)
    }, 1000)
  }, [router])

  // Actualizar la hora actual cada minuto
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))
    }

    updateTime()
    const interval = setInterval(updateTime, 60000)

    return () => clearInterval(interval)
  }, [])

  // Asegurarse de que el componente está montado para evitar problemas de hidratación
  useEffect(() => {
    setMounted(true)
  }, [])

  // Si está cargando, mostrar pantalla de carga
  if (cargando) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin mb-4 mx-auto h-12 w-12 border-4 border-white border-t-transparent rounded-full"></div>
          <p className="text-xl font-medium">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center p-4">
      <TabletFrame>
        {/* Barra de estado de tablet */}
        <div className="flex justify-between items-center px-4 py-1 bg-gradient-to-r from-primary/90 to-accent/90 text-white text-xs">
          <span>{currentTime}</span>
          <div className="flex items-center gap-2">
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={14} />
          </div>
        </div>

        <div className="flex flex-col h-full">
          {/* Encabezado */}
          <div className="p-3 bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md">Ajustes</h1>
              <p className="text-white/90 text-sm">Configuración de la aplicación</p>
            </div>

            {/* Información de usuario */}
            <div className="text-right">
              <p className="text-white font-medium">{usuario}</p>
              <p className="text-white/80 text-xs">Águila Roja</p>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-auto p-4 glass-effect">
            <motion.div
              className="grid grid-cols-1 gap-4 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Ajustes de apariencia */}
              <Card className="glass-card overflow-hidden">
                <CardHeader className="p-3 bg-gradient-to-r from-primary/90 to-red-700/90 text-white">
                  <CardTitle className="text-base flex items-center">
                    <Sun size={16} className="mr-2" />
                    Apariencia
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Moon size={18} />
                      <Label htmlFor="theme-mode">Modo oscuro</Label>
                    </div>
                    {mounted && (
                      <Switch
                        id="theme-mode"
                        checked={theme === "dark"}
                        onCheckedChange={(checked) => {
                          setTheme(checked ? "dark" : "light")
                          cookieService.set("theme", checked ? "dark" : "light")
                        }}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Ajustes de base de datos */}
              <Card className="glass-card overflow-hidden">
                <CardHeader className="p-3 bg-gradient-to-r from-primary/90 to-red-700/90 text-white">
                  <CardTitle className="text-base flex items-center">
                    <Database size={16} className="mr-2" />
                    Base de datos
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <div className="text-sm">
                    <p className="font-medium">Estado de conexión:</p>
                    <p className="flex items-center text-green-600 dark:text-green-400">
                      <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                      Conectado a PostgreSQL
                    </p>
                  </div>
                  <Button variant="outline" className="w-full btn-outline-modern">
                    Sincronizar datos
                  </Button>
                </CardContent>
              </Card>

              {/* Información de la cuenta */}
              <Card className="glass-card overflow-hidden">
                <CardHeader className="p-3 bg-gradient-to-r from-primary/90 to-red-700/90 text-white">
                  <CardTitle className="text-base flex items-center">
                    <User size={16} className="mr-2" />
                    Cuenta
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <div className="text-sm">
                    <p>
                      <span className="font-medium">Usuario:</span> {usuario}
                    </p>
                    <p>
                      <span className="font-medium">Rol:</span> Administrador
                    </p>
                  </div>
                  <Button variant="outline" className="w-full btn-outline-modern">
                    Cambiar contraseña
                  </Button>
                </CardContent>
              </Card>

              {/* Acerca de */}
              <Card className="glass-card overflow-hidden">
                <CardHeader className="p-3 bg-gradient-to-r from-primary/90 to-red-700/90 text-white">
                  <CardTitle className="text-base flex items-center">
                    <Info size={16} className="mr-2" />
                    Acerca de
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="text-sm space-y-1">
                    <p>
                      <span className="font-medium">Aplicación:</span> Registro de Actividades Sensoriales
                    </p>
                    <p>
                      <span className="font-medium">Versión:</span> 1.0.0
                    </p>
                    <p>
                      <span className="font-medium">Desarrollado por:</span> Águila Roja
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        <NavbarInferior />
        <Toaster />
      </TabletFrame>
    </main>
  )
}