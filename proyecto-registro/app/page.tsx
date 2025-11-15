"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Battery, Wifi, Signal, CheckCircle, AlertCircle, LogOut, XCircle } from 'lucide-react'
import { actividades } from "@/components/actividades"
import { TabletFrame } from "@/components/tablet-frame"
import { NavbarInferior } from "@/components/navbar-inferior"
import { useActividadStore } from "@/lib/store"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toast/toaster"
import { cookieService } from "@/lib/cookies"

export default function Home() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<string | null>("Santiago Dominguez")
  const [cargando, setCargando] = useState(true)

  // Usar el store para la actividad seleccionada
  const { actividadSeleccionadaId, setActividadSeleccionada } = useActividadStore()

  // Verificar si el usuario ha iniciado sesión
  useEffect(() => {
    const usuarioGuardado = cookieService.get("usuarioActual")

    // Simular carga
    setTimeout(() => {
      if (!usuarioGuardado) {
        router.push("/login")
      } else {
        setUsuario(usuarioGuardado)
      }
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

  // Función para seleccionar o deseleccionar actividad
  const handleSelectActivity = (id: number) => {
    // Si la actividad ya está seleccionada, la deseleccionamos
    if (actividadSeleccionadaId === id) {
      setActividadSeleccionada(null)
      toast({
        title: "Actividad deseleccionada",
        description: "Has anulado la selección de la actividad",
      })
    } else {
      // Si no está seleccionada o es otra diferente, la seleccionamos
      setActividadSeleccionada(id)
      toast({
        title: "Actividad seleccionada",
        description: `Has seleccionado: ${actividades.find((a) => a.id === id)?.titulo}`,
      })
    }
  }

  // Función para cerrar sesión
  const handleLogout = () => {
    cookieService.remove("usuarioActual")
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión correctamente",
    })
    router.push("/login")
  }

  // Variantes para animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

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
              <h1 className="text-2xl font-bold text-white drop-shadow-md">Actividades Sensoriales</h1>
              <p className="text-white/90 text-sm">
                {actividadSeleccionadaId
                  ? "Selecciona otra actividad o presiona la misma para anular"
                  : "Selecciona una actividad para comenzar"}
              </p>
            </div>

            {/* Información de usuario y botón de cerrar sesión */}
            <div className="flex items-center">
              <div className="mr-3 text-right">
                <p className="text-white font-medium">{usuario}</p>
                <p className="text-white/80 text-xs">Águila Roja</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 rounded-full"
                onClick={handleLogout}
              >
                <LogOut size={18} />
              </Button>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-auto p-4 glass-effect">
            {/* Alerta informativa */}
            {!actividadSeleccionadaId && (
              <Alert className="mb-4 bg-amber-50 dark:bg-amber-900/30 border-amber-300 dark:border-amber-700">
                <AlertCircle className="h-4 w-4 text-amber-500" />
                <AlertTitle className="text-amber-700 dark:text-amber-300">Selecciona una actividad</AlertTitle>
                <AlertDescription className="text-amber-600 dark:text-amber-400 text-sm">
                  Debes seleccionar una actividad antes de poder acceder a la sección de registro.
                </AlertDescription>
              </Alert>
            )}

            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {actividades.map((actividad) => (
                <motion.div key={actividad.id} variants={itemVariants}>
                  <Card
                    className={`glass-card rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                      actividadSeleccionadaId === actividad.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => handleSelectActivity(actividad.id)}
                  >
                    <div className="relative h-24 w-full">
                      <Image
                        src={actividad.imagen || "/placeholder.svg"}
                        alt={actividad.titulo}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                      {/* Indicador de selección con opción de anular */}
                      {actividadSeleccionadaId === actividad.id && (
                        <div className="absolute top-2 right-2 flex space-x-1">
                          <div className="bg-primary rounded-full p-1 shadow-lg">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                          <div className="bg-red-500/80 rounded-full p-1 shadow-lg">
                            <XCircle className="h-4 w-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <div className="flex items-center mb-1">
                        <div className={`p-1 rounded-full bg-white/90 mr-2 shadow-sm`}>
                          <span className="block w-5 h-5">{actividad.icono}</span>
                        </div>
                        <h3 className="text-sm font-bold">{actividad.titulo}</h3>
                      </div>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 line-clamp-2">{actividad.descripcion}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {actividadSeleccionadaId !== null && (
                <>
                  <Button
                    className="btn-primary-gradient rounded-full px-5 py-2 text-base shadow-lg"
                    onClick={() => router.push("/registro")}
                  >
                    Ir al Sistema de Registro
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="mt-2 text-sm text-white bg-primary/20 p-2 rounded-lg inline-block">
                    Actividad seleccionada: {actividades.find((a) => a.id === actividadSeleccionadaId)?.titulo}
                  </p>
                </>
              )}
            </motion.div>
          </div>
        </div>

        <NavbarInferior />
        <Toaster />
      </TabletFrame>
    </main>
  )
}