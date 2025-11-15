"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Clock,
  User,
  Hash,
  FileText,
  Target,
  Edit,
  Save,
  X,
  Search,
  History,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { NavbarInferior } from "@/components/navbar-inferior"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { LocalStorage, ACTIVIDADES_PREDEFINIDAS } from "@/lib/storage"

export default function RegistroPage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<any>(null)
  const [cargando, setCargando] = useState(true)
  const [actividadSeleccionada, setActividadSeleccionada] = useState<any>(null)
  const [registrosHistorial, setRegistrosHistorial] = useState<any[]>([])
  const [editandoRegistro, setEditandoRegistro] = useState<any>(null)
  const [dialogoAbierto, setDialogoAbierto] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Estados del cronómetro
  const [tiempo, setTiempo] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [tiempoInicioCronometro, setTiempoInicioCronometro] = useState<number>(0)
  const [tiempoFinCronometro, setTiempoFinCronometro] = useState<number>(0)
  const [registrosTiempo, setRegistrosTiempo] = useState<string[]>([])

  // Estados del formulario
  const [numeroRegistro, setNumeroRegistro] = useState("000001")
  const [formData, setFormData] = useState({
    cedula: "",
    nombres: "",
    apellidos: "",
    horaSesion: "",
    actividad: "",
    tiempo: "",
    descripcion: "",
    estado: "iniciado",
  })

  // Verificar autenticación y cargar datos
  useEffect(() => {
    const verificarAuth = () => {
      try {
        // Verificar si estamos en el cliente
        if (typeof window === "undefined") {
          return
        }

        const usuarioActual = LocalStorage.getUsuarioActual()
        const sesionActiva = localStorage.getItem("sesionActiva")

        if (!usuarioActual || sesionActiva !== "true") {
          router.push("/login")
          return
        }

        setUsuario(usuarioActual)

        // Verificar actividad seleccionada
        const actividadId = LocalStorage.getActividadSeleccionada()
        if (!actividadId) {
          toast({
            title: "No hay actividad seleccionada",
            description: "Debes seleccionar una actividad primero",
            variant: "destructive",
          })
          router.push("/")
          return
        }

        const actividad = ACTIVIDADES_PREDEFINIDAS.find((a) => a.id === actividadId)
        setActividadSeleccionada(actividad)
        setFormData((prev) => ({ ...prev, actividad: actividad?.titulo || "" }))

        // Cargar registros
        cargarRegistros()
        setCargando(false)
      } catch (error) {
        console.error("Error en verificación:", error)
        router.push("/login")
      }
    }

    verificarAuth()
  }, [router])

  // Cargar registros
  const cargarRegistros = () => {
    try {
      const registros = LocalStorage.getRegistros()
      setRegistrosHistorial(registros)

      // Calcular siguiente número de registro
      const ultimoNumero = LocalStorage.getUltimoNumeroRegistro()
      setNumeroRegistro((ultimoNumero + 1).toString().padStart(6, "0"))
    } catch (error) {
      console.error("Error al cargar registros:", error)
    }
  }

  // Actualizar la hora actual
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))

      // Actualizar hora de sesión si está vacía
      if (!formData.horaSesion) {
        setFormData((prev) => ({
          ...prev,
          horaSesion: now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        }))
      }
    }

    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [formData.horaSesion])

  // Cronómetro
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(() => {
        setTiempo((tiempo) => tiempo + 1)
      }, 10)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  // Formatear tiempo del cronómetro
  const formatTime = (centiseconds: number) => {
    const minutes = Math.floor(centiseconds / 6000)
    const seconds = Math.floor((centiseconds % 6000) / 100)
    const cs = centiseconds % 100
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${cs.toString().padStart(2, "0")}`
  }

  // Obtener hora actual de Ecuador (GMT-5)
  const obtenerHoraEcuador = () => {
    const now = new Date()
    const ecuadorTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Guayaquil" }))
    return ecuadorTime.toLocaleTimeString("es-ES", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  // Formatear fecha en formato DD/MM/YYYY
  const formatearFecha = (fechaISO: string) => {
  try {
    const fecha = new Date(fechaISO)
    const año = fecha.getFullYear()
    const mes = (fecha.getMonth() + 1).toString().padStart(2, "0")
    const dia = fecha.getDate().toString().padStart(2, "0")
    return `${dia}/${mes}/${año}`
  } catch (error) {
    console.error("Error al formatear fecha:", error)
    return "Fecha inválida"
  }
}


  // Función alternativa para formatear fecha usando toLocaleDateString
  const formatearFechaAlternativa = (fechaISO: string) => {
    try {
      const fecha = new Date(fechaISO)
      return fecha.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    } catch (error) {
      console.error("Error al formatear fecha:", error)
      return "Fecha inválida"
    }
  }

  // Controles del cronómetro
  const iniciarCronometro = () => {
    setIsRunning(true)
    setTiempoInicioCronometro(tiempo)

    const tiempoInicioFormateado = formatTime(tiempo)
    setRegistrosTiempo((prev) => [...prev, `Iniciado: ${tiempoInicioFormateado}`])

    toast({
      title: "Cronómetro iniciado",
      description: `Tiempo de inicio: ${tiempoInicioFormateado}`,
    })
  }

  const pausarCronometro = () => {
    setIsRunning(false)

    const tiempoPausaFormateado = formatTime(tiempo)
    setRegistrosTiempo((prev) => [...prev, `Pausado: ${tiempoPausaFormateado}`])

    toast({
      title: "Cronómetro pausado",
      description: `Pausado en: ${tiempoPausaFormateado}`,
    })
  }

  const finalizarCronometro = () => {
    setIsRunning(false)
    setTiempoFinCronometro(tiempo)

    const tiempoFinalFormateado = formatTime(tiempo)
    setRegistrosTiempo((prev) => [...prev, `Finalizado: ${tiempoFinalFormateado}`])

    toast({
      title: "Cronómetro finalizado",
      description: `Tiempo final: ${tiempoFinalFormateado}`,
    })
  }

  const reiniciarCronometro = () => {
    setIsRunning(false)
    setTiempo(0)
    setTiempoInicioCronometro(0)
    setTiempoFinCronometro(0)
    setRegistrosTiempo([])
    setFormData((prev) => ({ ...prev, tiempo: "" }))

    toast({
      title: "Cronómetro reiniciado",
      description: "Todos los tiempos han sido reiniciados",
    })
  }

  // Manejar cambios en el formulario
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Registrar estudiante
  const handleRegistrar = () => {
    if (!formData.cedula || !formData.nombres || !formData.apellidos) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos obligatorios",
        variant: "destructive",
      })
      return
    }

    try {
      const nuevoRegistro = {
        id: Date.now().toString(),
        numeroRegistro: Number.parseInt(numeroRegistro),
        cedula: formData.cedula,
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        horaSesion: formData.horaSesion,
        actividadId: actividadSeleccionada?.id,
        actividadTitulo: actividadSeleccionada?.titulo,
        tiempoInicio: formatTime(tiempoInicioCronometro),
        tiempoFinal: formatTime(tiempoFinCronometro || tiempo),
        horaRegistro: obtenerHoraEcuador(),
        descripcionActividad: formData.descripcion,
        estadoIniciado: formData.estado === "iniciado",
        estadoValorLogros: formData.estado === "valor-logros",
        estadoAdquirido: formData.estado === "terminado",
        historiaClinica: formData.tiempo, // Agregar este campo
        fechaRegistro: new Date().toISOString(),
      }

      LocalStorage.saveRegistro(nuevoRegistro)

      toast({
        title: "Registro exitoso",
        description: `Estudiante ${formData.nombres} ${formData.apellidos} registrado correctamente`,
      })

      // Recargar registros
      cargarRegistros()

      // Limpiar formulario
      setFormData({
        cedula: "",
        nombres: "",
        apellidos: "",
        horaSesion: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        actividad: actividadSeleccionada?.titulo || "",
        tiempo: "",
        descripcion: "",
        estado: "iniciado",
      })

      // Reiniciar cronómetro
      reiniciarCronometro()
    } catch (error) {
      console.error("Error al registrar:", error)
      toast({
        title: "Error al registrar",
        description: "No se pudo guardar el registro",
        variant: "destructive",
      })
    }
  }

  // Eliminar registro
  const eliminarRegistro = (id: string) => {
    try {
      LocalStorage.deleteRegistro(id)

      toast({
        title: "Registro eliminado",
        description: "El registro ha sido eliminado correctamente",
      })

      cargarRegistros()
    } catch (error) {
      console.error("Error al eliminar registro:", error)
      toast({
        title: "Error al eliminar",
        description: "No se pudo eliminar el registro",
        variant: "destructive",
      })
    }
  }

  // Abrir diálogo de edición
  const abrirEdicion = (registro: any) => {
    setEditandoRegistro({ ...registro })
    setDialogoAbierto(true)
  }

  // Guardar cambios de edición
  const guardarEdicion = () => {
    if (!editandoRegistro) return

    try {
      LocalStorage.updateRegistro(editandoRegistro)

      setDialogoAbierto(false)
      setEditandoRegistro(null)

      toast({
        title: "Registro actualizado",
        description: "Los cambios han sido guardados correctamente",
      })

      cargarRegistros()
    } catch (error) {
      console.error("Error al actualizar registro:", error)
      toast({
        title: "Error al actualizar",
        description: "No se pudieron guardar los cambios",
        variant: "destructive",
      })
    }
  }

  // Cancelar edición
  const cancelarEdicion = () => {
    setDialogoAbierto(false)
    setEditandoRegistro(null)
  }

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
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800">
      {/* Barra de estado */}
      <div className="flex justify-between items-center px-4 py-1 bg-red-600 text-white text-xs">
        <span>{currentTime}</span>
        <div className="flex items-center gap-2">
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      <div className="flex flex-col min-h-screen">
        {/* Encabezado */}
        <div className="p-3 bg-red-600 flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="mr-2 text-white hover:bg-white/20 rounded-full"
              onClick={() => router.push("/")}
            >
              <ArrowLeft size={18} />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">Registro de Actividades</h1>
            </div>
          </div>

          <div className="text-right">
            <p className="text-white font-medium">
              {usuario?.nombre} {usuario?.apellido}
            </p>
            <p className="text-white/80 text-xs">Águila Roja</p>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="flex-1 overflow-auto p-4 bg-white pb-20">
          <Tabs defaultValue="registro" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="registro" className="bg-red-600 text-white data-[state=active]:bg-red-700">
                Registro
              </TabsTrigger>
              <TabsTrigger value="historial" className="bg-gray-100 text-gray-600 data-[state=active]:bg-gray-200">
                Historial ({registrosHistorial.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="registro" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Panel izquierdo - Formulario de registro */}
                <Card className="bg-red-600 text-white">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <User className="mr-2 h-5 w-5" />
                      Registro del Niño
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Número de registro */}
                    <div className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
                      <div className="flex items-center">
                        <Hash className="mr-2 h-4 w-4" />
                        <span className="text-sm font-medium">Número de Registro:</span>
                      </div>
                      <span className="font-mono font-bold text-lg">{numeroRegistro}</span>
                    </div>

                    {/* Campos del formulario */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <Hash className="mr-1 h-4 w-4" />
                          Cédula
                        </Label>
                        <Input
                          value={formData.cedula}
                          onChange={(e) => handleInputChange("cedula", e.target.value)}
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10"
                          placeholder="Número de cédula"
                        />
                      </div>
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <Clock className="mr-1 h-4 w-4" />
                          Hora Sesión
                        </Label>
                        <Select
                          value={formData.horaSesion}
                          onValueChange={(value) => handleInputChange("horaSesion", value)}
                        >
                          <SelectTrigger className="bg-white/10 border-white/20 text-white h-10">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="08:00">08:00</SelectItem>
                            <SelectItem value="09:00">09:00</SelectItem>
                            <SelectItem value="10:00">10:00</SelectItem>
                            <SelectItem value="11:00">11:00</SelectItem>
                            <SelectItem value="14:00">14:00</SelectItem>
                            <SelectItem value="15:00">15:00</SelectItem>
                            <SelectItem value="16:00">16:00</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <User className="mr-1 h-4 w-4" />
                          Nombres
                        </Label>
                        <Input
                          value={formData.nombres}
                          onChange={(e) => handleInputChange("nombres", e.target.value)}
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10"
                          placeholder="Nombres del niño"
                        />
                      </div>
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <User className="mr-1 h-4 w-4" />
                          Apellidos
                        </Label>
                        <Input
                          value={formData.apellidos}
                          onChange={(e) => handleInputChange("apellidos", e.target.value)}
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10"
                          placeholder="Apellidos del niño"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <Target className="mr-1 h-4 w-4" />
                          Actividad
                        </Label>
                        <div className="bg-white/10 border border-white/20 rounded-md p-3 flex items-center h-10">
                          <span className="mr-2 text-lg">{actividadSeleccionada?.icono}</span>
                          <span className="text-sm font-medium">{actividadSeleccionada?.titulo}</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-white/90 text-sm flex items-center mb-2">
                          <FileText className="mr-1 h-4 w-4" />
                          Historia Clínica
                        </Label>
                        <Input
                          value={formData.tiempo}
                          onChange={(e) => handleInputChange("tiempo", e.target.value)}
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10"
                          placeholder="Registre la historia clínica"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-white/90 text-sm flex items-center mb-2">
                        <FileText className="mr-1 h-4 w-4" />
                        Descripción de la actividad
                      </Label>
                      <Textarea
                        value={formData.descripcion}
                        onChange={(e) => handleInputChange("descripcion", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[80px] resize-none"
                        placeholder="Escribir texto..."
                      />
                    </div>

                    {/* Estado de la actividad */}
                    <div className="bg-white/10 p-4 rounded-lg">
                      <Label className="text-white text-sm font-semibold mb-3 block">Estado de la actividad</Label>
                      <RadioGroup
                        value={formData.estado}
                        onValueChange={(value) => handleInputChange("estado", value)}
                        className="space-y-3"
                      >
                        <div className="flex items-center space-x-3 bg-white/10 p-2 rounded-md">
                          <RadioGroupItem
                            value="iniciado"
                            id="iniciado"
                            className="border-2 border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-red-600"
                          />
                          <Label htmlFor="iniciado" className="text-white text-sm font-medium cursor-pointer">
                            🟡 Iniciado
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 bg-white/10 p-2 rounded-md">
                          <RadioGroupItem
                            value="valor-logros"
                            id="valor-logros"
                            className="border-2 border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-red-600"
                          />
                          <Label htmlFor="valor-logros" className="text-white text-sm font-medium cursor-pointer">
                            🟠 Vías de logro
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 bg-white/10 p-2 rounded-md">
                          <RadioGroupItem
                            value="terminado"
                            id="terminado"
                            className="border-2 border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-red-600"
                          />
                          <Label htmlFor="terminado" className="text-white text-sm font-medium cursor-pointer">
                            🟢 Adquirido
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>

                {/* Panel derecho - Cronómetro */}
                <Card className="bg-red-600 text-white">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <Clock className="mr-2 h-5 w-5" />
                      Cronómetro
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Display del cronómetro */}
                    <div className="text-center">
                      <div className="text-4xl font-mono font-bold mb-4 bg-black/20 p-4 rounded-lg border-2 border-white/20">
                        {formatTime(tiempo)}
                      </div>

                      {/* Botones del cronómetro */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {!isRunning ? (
                          <Button
                            onClick={iniciarCronometro}
                            className="bg-green-600 hover:bg-green-700 text-white h-10 font-medium"
                            size="sm"
                          >
                            <Play className="mr-2 h-4 w-4" />
                            Iniciar
                          </Button>
                        ) : (
                          <Button
                            onClick={pausarCronometro}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white h-10 font-medium"
                            size="sm"
                          >
                            <Pause className="mr-2 h-4 w-4" />
                            Pausar
                          </Button>
                        )}

                        <Button
                          onClick={finalizarCronometro}
                          className="bg-blue-600 hover:bg-blue-700 text-white h-10 font-medium"
                          size="sm"
                        >
                          <Clock className="mr-2 h-4 w-4" />
                          Finalizar
                        </Button>

                        <Button
                          onClick={reiniciarCronometro}
                          className="bg-gray-600 hover:bg-gray-700 text-white col-span-2 h-10 font-medium"
                          size="sm"
                        >
                          <RotateCcw className="mr-2 h-4 w-4" />
                          Reiniciar
                        </Button>
                      </div>
                    </div>

                    {/* Registro de tiempos */}
                    <div>
                      <Label className="text-white/90 text-sm flex items-center mb-2">
                        <Clock className="mr-1 h-4 w-4" />
                        Registro de Tiempos
                      </Label>
                      <div className="bg-white/10 rounded-lg p-3 h-32 overflow-y-auto border border-white/20">
                        {registrosTiempo.length === 0 ? (
                          <p className="text-white/60 text-sm text-center mt-8">No hay registros aún</p>
                        ) : (
                          <div className="space-y-1">
                            {registrosTiempo.map((tiempo, index) => (
                              <div key={index} className="text-sm font-mono bg-white/10 p-1 rounded">
                                {tiempo}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Botón de registrar */}
                    <div className="pt-4">
                      <Button
                        onClick={handleRegistrar}
                        className="w-full bg-white text-red-600 hover:bg-white/90 font-bold h-12 text-lg shadow-lg border-2 border-white"
                      >
                        <User className="mr-2 h-5 w-5" />
                        REGISTRAR ESTUDIANTE
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="historial">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <History className="mr-2 h-5 w-5" />
                      Historial de Registros
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={cargarRegistros}
                      className="text-red-600 border-red-300 hover:bg-red-50"
                    >
                      Actualizar
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Barra de búsqueda por cédula */}
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <Input
                        placeholder="Buscar por cédula del estudiante..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 rounded-lg border-gray-200 focus:border-red-300 focus:ring-red-300"
                      />
                    </div>
                  </div>

                  {registrosHistorial.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No hay registros disponibles</p>
                  ) : (
                    <div className="space-y-4">
                      {registrosHistorial
                        .filter((registro) => {
                          if (!searchTerm) return true
                          return registro.cedula.includes(searchTerm)
                        })
                        .map((registro) => (
                          <div key={registro.id} className="border rounded-lg p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">
                                  {registro.nombres} {registro.apellidos}
                                </h3>
                                <p className="text-sm text-gray-600">#{registro.numeroRegistro}</p>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => abrirEdicion(registro)}
                                  className="flex items-center"
                                >
                                  <Edit className="h-4 w-4 mr-1" />
                                  Editar
                                </Button>
                                <Button variant="destructive" size="sm" onClick={() => eliminarRegistro(registro.id)}>
                                  Eliminar
                                </Button>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <strong>Cédula:</strong> {registro.cedula}
                              </div>
                              <div>
                                <strong>Actividad:</strong> {registro.actividadTitulo || "N/A"}
                              </div>
                              <div>
                                <strong>Hora sesión:</strong> {registro.horaSesion}
                              </div>
                              <div>
                                <strong>Tiempo de inicio:</strong> {registro.tiempoInicio || "00:00:00"}
                              </div>
                              <div>
                                <strong>Hora del registro:</strong> {registro.horaRegistro || "N/A"}
                              </div>
                              <div>
                                <strong>Tiempo final:</strong> {registro.tiempoFinal || "00:00:00"}
                              </div>
                              <div>
                                <strong>Estado:</strong>
                                <span
                                  className={`ml-1 px-2 py-1 rounded text-xs ${
                                    registro.estadoAdquirido
                                      ? "bg-green-100 text-green-800"
                                      : registro.estadoValorLogros
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-blue-100 text-blue-800"
                                  }`}
                                >
                                  {registro.estadoAdquirido
                                    ? "🟢 adquirido"
                                    : registro.estadoValorLogros
                                      ? "🟠 vías de logro"
                                      : "🟡 iniciado"}
                                </span>
                              </div>
                              <div>
                                <strong>Fecha:</strong> {formatearFechaAlternativa(registro.fechaRegistro)}
                              </div>
                              <div>
                                <strong>Historia Clínica:</strong> {registro.historiaClinica || "N/A"}
                              </div>
                            </div>
                            {registro.descripcionActividad && (
                              <div className="mt-2">
                                <strong>Descripción:</strong> {registro.descripcionActividad}
                              </div>
                            )}
                          </div>
                        ))}

                      {/* Mensaje cuando no hay resultados de búsqueda */}
                      {searchTerm && registrosHistorial.filter((r) => r.cedula.includes(searchTerm)).length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-gray-500">No se encontraron registros para la cédula: {searchTerm}</p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <NavbarInferior />
      <Toaster />

      {/* Diálogo de edición */}
      <Dialog open={dialogoAbierto} onOpenChange={setDialogoAbierto}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Registro</DialogTitle>
          </DialogHeader>
          {editandoRegistro && (
            <div className="space-y-4">
              <div>
                <Label>Nombres</Label>
                <Input
                  value={editandoRegistro.nombres}
                  onChange={(e) => setEditandoRegistro({ ...editandoRegistro, nombres: e.target.value })}
                />
              </div>
              <div>
                <Label>Apellidos</Label>
                <Input
                  value={editandoRegistro.apellidos}
                  onChange={(e) => setEditandoRegistro({ ...editandoRegistro, apellidos: e.target.value })}
                />
              </div>
              <div>
                <Label>Cédula</Label>
                <Input
                  value={editandoRegistro.cedula}
                  onChange={(e) => setEditandoRegistro({ ...editandoRegistro, cedula: e.target.value })}
                />
              </div>
              <div>
                <Label>Descripción</Label>
                <Textarea
                  value={editandoRegistro.descripcionActividad || ""}
                  onChange={(e) => setEditandoRegistro({ ...editandoRegistro, descripcionActividad: e.target.value })}
                />
              </div>
              <div>
                <Label>Historia Clínica</Label>
                <Input
                  value={editandoRegistro.historiaClinica || ""}
                  onChange={(e) => setEditandoRegistro({ ...editandoRegistro, historiaClinica: e.target.value })}
                />
              </div>
              <div>
                <Label>Estado de la actividad</Label>
                <RadioGroup
                  value={
                    editandoRegistro.estadoAdquirido
                      ? "terminado"
                      : editandoRegistro.estadoValorLogros
                        ? "valor-logros"
                        : "iniciado"
                  }
                  onValueChange={(value) =>
                    setEditandoRegistro({
                      ...editandoRegistro,
                      estado: value,
                      estadoIniciado: value === "iniciado",
                      estadoValorLogros: value === "valor-logros",
                      estadoAdquirido: value === "terminado",
                    })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="iniciado" id="edit-iniciado" />
                    <Label htmlFor="edit-iniciado">🟡 Iniciado</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="valor-logros" id="edit-valor-logros" />
                    <Label htmlFor="edit-valor-logros">🟠 Vías de logro</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="terminado" id="edit-terminado" />
                    <Label htmlFor="edit-terminado">🟢 Adquirido</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={guardarEdicion} className="flex-1">
                  <Save className="h-4 w-4 mr-1" />
                  Guardar
                </Button>
                <Button variant="outline" onClick={cancelarEdicion} className="flex-1">
                  <X className="h-4 w-4 mr-1" />
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}
