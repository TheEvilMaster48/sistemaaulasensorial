"use client"

import React from "react"

interface TabletFrameProps {
  children: React.ReactNode
}

export function TabletFrame({ children }: TabletFrameProps) {
  return (
    <div className="tablet-frame rounded-[40px] p-3 max-w-4xl w-full h-[90vh] max-h-[800px] shadow-2xl">
      <div className="tablet-screen rounded-[30px] w-full h-full overflow-hidden relative">
        {children}
      </div>
    </div>
  )
}