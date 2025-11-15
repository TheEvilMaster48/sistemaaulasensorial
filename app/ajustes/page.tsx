"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import LocalStorage from "@/lib/storage"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { ArrowLeft } from "lucide-react"
import { ConfiguracionApp } from "@/lib/storage"

export default function AjustesPage() {
  const router = useRouter()
  const [modoOscuroTemp, setModoOscuroTemp] = useState(false)
  const [idiomaTemp, setIdiomaTemp] = useState<"es" | "en">("es")
  const [tamanoTextoTemp, setTamanoTextoTemp] = useState<"pequeno" | "medio" | "grande">("medio")
  const [idioma, setIdioma] = useState<"es" | "en">("es")

  // CONVERTIR VALORES ENTRE SLIDER Y STRING
  const mapTamanoToNumber = (valor: "pequeno" | "medio" | "grande"): number => {
    switch (valor) {
      case "pequeno":
        return 14
      case "grande":
        return 20
      default:
        return 16
    }
  }

  const mapNumberToTamano = (valor: number): "pequeno" | "medio" | "grande" => {
    if (valor <= 14) return "pequeno"
    if (valor >= 20) return "grande"
    return "medio"
  }

  // CARGAR CONFIGURACIÓN DESDE LOCALSTORAGE
  useEffect(() => {
    const config: ConfiguracionApp | null = LocalStorage.getConfiguracion()
    if (config) {
      setModoOscuroTemp(config.modoOscuro ?? false)
      setIdiomaTemp(config.idioma ?? "es")
      setTamanoTextoTemp(config.tamanoTexto ?? "medio")
      setIdioma(config.idioma ?? "es")

      // APLICAR TAMAÑO GUARDADO
      const fontSize = mapTamanoToNumber(config.tamanoTexto)
      document.documentElement.style.fontSize = `${fontSize}px`
    }
  }, [])

  // ACTUALIZAR TÍTULO SEGÚN IDIOMA
  useEffect(() => {
    const traducciones: Record<"es" | "en", { titulo: string }> = {
      es: { titulo: "Ajustes" },
      en: { titulo: "Settings" },
    }
    document.title = traducciones[idiomaTemp].titulo
  }, [idiomaTemp])

  // GUARDAR CAMBIOS
  const guardarCambios = () => {
    const nuevaConfig: ConfiguracionApp = {
      modoOscuro: modoOscuroTemp,
      idioma: idiomaTemp,
      tamanoTexto: tamanoTextoTemp,
    }

    LocalStorage.saveConfiguracion(nuevaConfig)
    document.documentElement.setAttribute("data-theme", modoOscuroTemp ? "dark" : "light")
    document.documentElement.style.fontSize = `${mapTamanoToNumber(tamanoTextoTemp)}px`
    setIdioma(idiomaTemp)

    toast.success(idiomaTemp === "es" ? "Configuración guardada" : "Settings saved")
    router.push("/")
  }

  // VALOR NUMÉRICO PARA EL SLIDER
  const sliderValue = [mapTamanoToNumber(tamanoTextoTemp)]

  return (
    <motion.div
      className="p-4 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {idiomaTemp === "es" ? "Ajustes del Sistema" : "System Settings"}
        </h1>
        <Button variant="ghost" onClick={() => router.push("/")}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          {idiomaTemp === "es" ? "Inicio" : "Home"}
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="modoOscuro">
          {idiomaTemp === "es" ? "Modo Oscuro" : "Dark Mode"}
        </Label>
        <Switch
          id="modoOscuro"
          checked={modoOscuroTemp}
          onCheckedChange={(checked) => setModoOscuroTemp(checked)}
        />
      </div>

      <div>
        <Label htmlFor="idioma">
          {idiomaTemp === "es" ? "Idioma" : "Language"}
        </Label>
        <Select value={idiomaTemp} onValueChange={(v: "es" | "en") => setIdiomaTemp(v)}>
          <SelectTrigger className="w-full mt-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="es">Español</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="tamanoTexto">
          {idiomaTemp === "es" ? "Tamaño del texto" : "Text Size"}
        </Label>
        <Slider
          min={12}
          max={22}
          step={1}
          value={sliderValue}
          onValueChange={(value) => setTamanoTextoTemp(mapNumberToTamano(value[0]))}
          className="mt-4"
        />
        <p className="mt-2 text-sm text-gray-600">
          {tamanoTextoTemp === "pequeno"
            ? idiomaTemp === "es" ? "Pequeño" : "Small"
            : tamanoTextoTemp === "medio"
            ? idiomaTemp === "es" ? "Medio" : "Medium"
            : idiomaTemp === "es" ? "Grande" : "Large"}
        </p>
      </div>

      <Button
        onClick={guardarCambios}
        className="w-full mt-4 text-white bg-red-600 hover:bg-red-700"
      >
        {idiomaTemp === "es"
          ? "Aplicar ajustes y volver al inicio"
          : "Apply settings and return to home"}
      </Button>
    </motion.div>
  )
}
