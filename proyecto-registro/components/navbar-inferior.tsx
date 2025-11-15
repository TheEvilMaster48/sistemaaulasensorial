"use client"

import { useRouter } from "next/navigation"
import { Home, Users, Settings, ClipboardList } from 'lucide-react'
import { cn } from "@/lib/utils"

export function NavbarInferior() {
  const router = useRouter()

  const navItems = [
    { icon: Home, label: "Inicio", href: "/" },
    { icon: ClipboardList, label: "Registro", href: "/registro" },
    { icon: Users, label: "Estudiantes", href: "/estudiantes" },
    { icon: Settings, label: "Ajustes", href: "/ajustes" },
  ]

  return (
    <div className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 py-2 px-4">
      <div className="flex justify-around items-center">
        {navItems.map((item) => (
          <button
            key={item.href}
            className="flex flex-col items-center justify-center p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => router.push(item.href)}
          >
            <item.icon className="h-6 w-6 text-gray-600 dark:text-gray-400" />
            <span className="text-xs mt-1 text-gray-600 dark:text-gray-400">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}