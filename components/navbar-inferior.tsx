"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ClipboardList, Users, Settings } from "lucide-react"

export function NavbarInferior() {
  const pathname = usePathname()

  return (
    <nav className="w-full bg-white border-t border-gray-200 flex justify-around items-center h-16">
      <Link href="/" className="flex flex-col items-center text-xs font-medium gap-1">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${pathname === "/" ? "bg-red-100 text-red-600" : "text-gray-500"}`}>
          <Home size={20} />
        </div>
        <span className={pathname === "/" ? "text-red-600" : "text-gray-500"}>Inicio</span>
      </Link>

      <Link href="/registro" className="flex flex-col items-center text-xs font-medium gap-1">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${pathname === "/registro" ? "bg-red-100 text-red-600" : "text-gray-500"}`}>
          <ClipboardList size={20} />
        </div>
        <span className={pathname === "/registro" ? "text-red-600" : "text-gray-500"}>Registro</span>
      </Link>

      <Link href="/historial" className="flex flex-col items-center text-xs font-medium gap-1">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${pathname === "/historial" ? "bg-red-100 text-red-600" : "text-gray-500"}`}>
          <Users size={20} />
        </div>
        <span className={pathname === "/historial" ? "text-red-600" : "text-gray-500"}>Estudiantes</span>
      </Link>

      <Link href="/ajustes" className="flex flex-col items-center text-xs font-medium gap-1">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${pathname === "/ajustes" ? "bg-red-100 text-red-600" : "text-gray-500"}`}>
          <Settings size={20} />
        </div>
        <span className={pathname === "/ajustes" ? "text-red-600" : "text-gray-500"}>Ajustes</span>
      </Link>
    </nav>
  )
}
