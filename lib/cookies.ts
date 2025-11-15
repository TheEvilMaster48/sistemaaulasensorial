import Cookies from "js-cookie"

const DEFAULT_EXPIRY_DAYS = 7

export const cookieService = {
  set: (key: string, value: any, options?: Cookies.CookieAttributes) => {
    const stringValue = typeof value === "object" ? JSON.stringify(value) : String(value)
    Cookies.set(key, stringValue, {
      expires: DEFAULT_EXPIRY_DAYS,
      path: "/",
      sameSite: "strict",
      ...options,
    })
  },

  get: (key: string, defaultValue: any = null) => {
    const value = Cookies.get(key)
    if (!value) return defaultValue

    try {
      return JSON.parse(value)
    } catch (e) {
      return value
    }
  },

  remove: (key: string, options?: Cookies.CookieAttributes) => {
    Cookies.remove(key, {
      path: "/",
      ...options,
    })
  },

  exists: (key: string) => {
    return Cookies.get(key) !== undefined
  },
}