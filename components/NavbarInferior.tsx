"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Settings, ClipboardList } from "lucide-react"

const NavbarInferior = () => {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow z-50">
      <div className="flex justify-around py-2">
        <Link href="/">
          <div className={`flex flex-col items-center ${pathname === "/" ? "text-red-600" : "text-gray-500"}`}>
            <Home size={24} />
            <span className="text-xs">Inicio</span>
          </div>
        </Link>
        <Link href="/registro">
          <div className={`flex flex-col items-center ${pathname === "/registro" ? "text-red-600" : "text-gray-500"}`}>
            <ClipboardList size={24} />
            <span className="text-xs">Registro</span>
          </div>
        </Link>
        <Link href="/ajustes">
          <div className={`flex flex-col items-center ${pathname === "/ajustes" ? "text-red-600" : "text-gray-500"}`}>
            <Settings size={24} />
            <span className="text-xs">Ajustes</span>
          </div>
        </Link>
      </div>
    </nav>
  )
}

export default NavbarInferior
