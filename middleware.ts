import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Este middleware ya no es necesario ya que ahora usamos express-session
// para manejar la autenticación del lado del servidor.
// La autenticación ahora se maneja en el servidor Express.

export function middleware(request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: [],
}
