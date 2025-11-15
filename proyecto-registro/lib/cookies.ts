import Cookies from "js-cookie"

// Duración predeterminada de las cookies (7 días)
const DEFAULT_EXPIRY_DAYS = 7

export const cookieService = {
  // Establecer una cookie con valor y opciones
  set: (key: string, value: any, options?: Cookies.CookieAttributes) => {
    const stringValue = typeof value === "object" ? JSON.stringify(value) : String(value)
    Cookies.set(key, stringValue, {
      expires: DEFAULT_EXPIRY_DAYS,
      path: "/",
      sameSite: "strict",
      ...options,
    })
  },

  // Obtener el valor de una cookie
  get: (key: string, defaultValue: any = null) => {
    const value = Cookies.get(key)
    if (!value) return defaultValue

    // Intentar parsear como JSON, si falla devolver el valor como string
    try {
      return JSON.parse(value)
    } catch (e) {
      return value
    }
  },

  // Eliminar una cookie
  remove: (key: string, options?: Cookies.CookieAttributes) => {
    Cookies.remove(key, {
      path: "/",
      ...options,
    })
  },

  // Comprobar si existe una cookie
  exists: (key: string) => {
    return Cookies.get(key) !== undefined
  },
}