import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

const subscribe = (onChange: () => void) => {
    const mql = window.matchMedia(QUERY)
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
}

const getSnapshot = () => window.matchMedia(QUERY).matches

// Server snapshot: assume motion is fine so the animated path is the default.
const getServerSnapshot = () => false

export const usePrefersReducedMotion = () =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
