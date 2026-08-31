import type { ReactNode } from "react"
import React, {
  createContext,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react"
import type {
  GlobalOptions as ConfettiGlobalOptions,
  CreateTypes as ConfettiInstance,
  Options as ConfettiOptions,
} from "canvas-confetti"
import confetti from "canvas-confetti"

export type ConfettiRef = {
  fire: (options?: ConfettiOptions) => Promise<void> | void
  fireFireworks: () => void
  fireSideCannons: () => void
  fireStars: () => void
}

type Props = React.ComponentPropsWithRef<"canvas"> & {
  options?: ConfettiOptions
  globalOptions?: ConfettiGlobalOptions
  manualstart?: boolean
  children?: ReactNode
}

export const ConfettiContext = createContext<ConfettiRef | null>(null)

export const Confetti = forwardRef<ConfettiRef, Props>((props, ref) => {
  const {
    options,
    globalOptions = { resize: true, useWorker: true },
    manualstart = false,
    children,
    className,
    ...rest
  } = props

  const canvasNodeRef = useRef<HTMLCanvasElement | null>(null)
  const instanceRef = useRef<ConfettiInstance | null>(null)
  const optionsRef = useRef(options)
  const globalOptionsRef = useRef(globalOptions)

  useEffect(() => {
    optionsRef.current = options
  }, [options])

  useEffect(() => {
    globalOptionsRef.current = globalOptions
  }, [globalOptions])

  useEffect(() => {
    if (canvasNodeRef.current && !instanceRef.current) {
      instanceRef.current = confetti.create(canvasNodeRef.current, {
        resize: true,
        useWorker: true,
        ...globalOptionsRef.current,
      })
    }

    return () => {
      instanceRef.current?.reset()
      instanceRef.current = null
    }
  }, [])

  const fire = useCallback(async (opts: ConfettiOptions = {}) => {
    try {
      const defaultColors = ['#e02451', '#5fbca4', '#ffffff', '#ffd700', '#ff7597', '#7ee2ca']
      await instanceRef.current?.({
        colors: defaultColors,
        ...optionsRef.current,
        ...opts,
      })
    } catch (error) {
      console.error("Confetti error:", error)
    }
  }, [])

  // Celebratory Fireworks helper with purple devil emoji 😈
  const fireFireworks = useCallback(() => {
    const duration = 3.5 * 1000
    const animationEnd = Date.now() + duration
    const devilShape = (confetti as any).shapeFromText
      ? (confetti as any).shapeFromText({ text: '😈', scalar: 3 })
      : 'square'

    const defaults = {
      startVelocity: 35,
      spread: 360,
      ticks: 90,
      zIndex: 9999,
      shapes: [devilShape, 'circle', 'square'],
      scalar: 1.5,
    }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: ReturnType<typeof setInterval> = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 45 * (timeLeft / duration)

      // Burst with purple devils and brand colors
      void instanceRef.current?.({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.35), y: Math.random() - 0.2 },
        colors: ['#a855f7', '#8b5cf6', '#e02451', '#5fbca4', '#ffffff', '#ffd700'],
      })
      void instanceRef.current?.({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.65, 0.9), y: Math.random() - 0.2 },
        colors: ['#9333ea', '#7c3aed', '#ff7597', '#7ee2ca', '#ffffff', '#f59e0b'],
      })
    }, 240)
  }, [])

  // Side Cannons helper
  const fireSideCannons = useCallback(() => {
    const end = Date.now() + 3 * 1000
    const colors = ['#e02451', '#5fbca4', '#ffffff', '#ffd700']

    ;(function frame() {
      instanceRef.current?.({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: colors,
      })
      instanceRef.current?.({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: colors,
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    })()
  }, [])

  // Stars helper
  const fireStars = useCallback(() => {
    const defaults = {
      spread: 360,
      ticks: 80,
      gravity: 0.6,
      decay: 0.94,
      startVelocity: 30,
      shapes: ['star'] as any,
      colors: ['#FFE400', '#FFBD00', '#E89400', '#FFCA6C', '#FDFFB8'],
    }

    void instanceRef.current?.({
      ...defaults,
      particleCount: 60,
      scalar: 1.2,
      origin: { x: 0.5, y: 0.4 },
    })
  }, [])

  const api = useMemo<ConfettiRef>(
    () => ({ fire, fireFireworks, fireSideCannons, fireStars }),
    [fire, fireFireworks, fireSideCannons, fireStars]
  )

  useImperativeHandle(ref, () => api, [api])

  useEffect(() => {
    if (!manualstart) {
      void fire()
    }
  }, [manualstart, fire])

  return (
    <ConfettiContext.Provider value={api}>
      <canvas
        ref={canvasNodeRef}
        className={className || "fixed inset-0 pointer-events-none z-[9999] w-full h-full"}
        {...rest}
      />
      {children}
    </ConfettiContext.Provider>
  )
})

Confetti.displayName = "Confetti"

