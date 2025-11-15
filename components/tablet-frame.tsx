import type { ReactNode } from "react"

interface TabletFrameProps {
  children: ReactNode
}

export function TabletFrame({ children }: TabletFrameProps) {
  return (
    <div className="relative">
      {/* Marco exterior del tablet - GRANDE como tablet real */}
      <div className="bg-gradient-to-b from-zinc-800 to-zinc-900 p-8 rounded-[3rem] shadow-[0_0_80px_rgba(0,0,0,0.5)] border-4 border-zinc-700">
        {/* Cámara frontal */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-zinc-600 rounded-full"></div>
        
        {/* Pantalla del tablet */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-inner w-[900px] h-[650px] relative border-2 border-zinc-600">
          {/* Botón home */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1.5 bg-gray-400 rounded-full z-20"></div>

          {/* Contenido */}
          <div className="w-full h-full overflow-hidden relative">{children}</div>
        </div>
        
        {/* Botones laterales del tablet */}
        <div className="absolute left-2 top-32 w-1 h-12 bg-zinc-600 rounded-full"></div>
        <div className="absolute left-2 top-48 w-1 h-8 bg-zinc-600 rounded-full"></div>
        <div className="absolute right-2 top-40 w-1 h-16 bg-zinc-600 rounded-full"></div>
      </div>
    </div>
  )
}