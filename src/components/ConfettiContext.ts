import { createContext } from "react"
import type { ConfettiRef } from "./Confetti"

/** Lives in its own module so Confetti.tsx only exports components (keeps Fast Refresh working). */
export const ConfettiContext = createContext<ConfettiRef | null>(null)
