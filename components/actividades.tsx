// Datos de actividades para la aplicación
import { Puzzle, Layers, Footprints, Droplets, Dices, Shapes } from 'lucide-react'

export interface ActividadData {
  id: number
  titulo: string
  descripcion: string
  icono: React.ReactNode
  color: string
  bg_color: string
  border_color: string
  imagen: string
}

export const actividades: ActividadData[] = [
  {
    id: 1,
    titulo: "Laberinto",
    descripcion: "Actividad de laberinto para desarrollar habilidades motoras y resolución de problemas.",
    icono: <Puzzle className="h-full w-full text-purple-600" />,
    color: "text-purple-600",
    bg_color: "bg-purple-100 dark:bg-purple-900/30",
    border_color: "border-purple-300 dark:border-purple-700",
    imagen: "/images/laberinto.png"
  },
  {
    id: 2,
    titulo: "Cuerdas",
    descripcion: "Actividades con cuerdas para mejorar la coordinación y el equilibrio.",
    icono: <Layers className="h-full w-full text-yellow-600" />,
    color: "text-yellow-600",
    bg_color: "bg-yellow-100 dark:bg-yellow-900/30",
    border_color: "border-yellow-300 dark:border-yellow-700",
    imagen: "/images/cuerdas.png"
  },
  {
    id: 3,
    titulo: "Camino",
    descripcion: "Recorrido de caminos sensoriales para estimular los sentidos.",
    icono: <Footprints className="h-full w-full text-blue-600" />,
    color: "text-blue-600",
    bg_color: "bg-blue-100 dark:bg-blue-900/30",
    border_color: "border-blue-300 dark:border-blue-700",
    imagen: "/images/camino.png"
  },
  {
    id: 4,
    titulo: "Burbujas",
    descripcion: "Juegos con burbujas para estimular la vista y la coordinación.",
    icono: <Droplets className="h-full w-full text-green-600" />,
    color: "text-green-600",
    bg_color: "bg-green-100 dark:bg-green-900/30",
    border_color: "border-green-300 dark:border-green-700",
    imagen: "/images/burbujas.png"
  },
  {
    id: 5,
    titulo: "Cubos",
    descripcion: "Actividades con cubos para desarrollar habilidades de construcción y coordinación.",
    icono: <Dices className="h-full w-full text-cyan-600" />,
    color: "text-cyan-600",
    bg_color: "bg-cyan-100 dark:bg-cyan-900/30",
    border_color: "border-cyan-300 dark:border-cyan-700",
    imagen: "/images/cubos.png"
  },
  {
    id: 6,
    titulo: "Panel Sensorial",
    descripcion: "Panel con diferentes texturas y elementos para estimular los sentidos.",
    icono: <Shapes className="h-full w-full text-orange-600" />,
    color: "text-orange-600",
    bg_color: "bg-orange-100 dark:bg-orange-900/30",
    border_color: "border-orange-300 dark:border-orange-700",
    imagen: "/images/panel-sensorial.png"
  }
]