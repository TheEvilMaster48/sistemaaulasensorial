Set-Content -Path "components\ui\use-toast.ts" -Value @'
// Adapted from: https://ui.shadcn.com/docs/components/toast
import { useState, useEffect, useCallback } from "react"

const TOAST_LIMIT = 5
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = {
  id: string
  title?: string
  description?: string
  action?: React.ReactNode
  variant?: "default" | "destructive"
}

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_VALUE
  return count.toString()
}

type Toast = {
  id: string
  title?: string
  description?: string
  action?: React.ReactNode
  variant?: "default" | "destructive"
}

type ToastActionElement = React.ReactElement

export const reducer = (state: Toast[], action: any) => {
  switch (action.type) {
    case "ADD_TOAST":
      return [
        ...state,
        {
          id: action.toast.id || genId(),
          title: action.toast.title,
          description: action.toast.description,
          action: action.toast.action,
          variant: action.toast.variant,
        },
      ].slice(-TOAST_LIMIT)

    case "UPDATE_TOAST":
      return state.map((t) =>
        t.id === action.toast.id
          ? { ...t, ...action.toast }
          : t
      )

    case "DISMISS_TOAST": {
      const { id } = action

      return state.filter((t) => t.id !== id)
    }

    case "REMOVE_TOAST": {
      const { id } = action

      return state.filter((t) => t.id !== id)
    }

    default:
      return state
  }
}

const listeners: Array<(state: Toast[]) => void> = []

let memoryState: Toast[] = []

function dispatch(action: any) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

export function toast({
  title,
  description,
  action,
  variant,
}: {
  title?: string
  description?: string
  action?: React.ReactNode
  variant?: "default" | "destructive"
}) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      id,
      title,
      description,
      action,
      variant,
    },
  })

  return {
    id,
    dismiss,
    update,
  }
}

export function useToast() {
  const [state, setState] = useState<Toast[]>(memoryState)

  useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    toast,
    toasts: state,
    dismiss: (id: string) => dispatch({ type: "DISMISS_TOAST", id }),
  }
}
'@