import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode
    className?: string
    spotlightColor?: string
}

export const SpotlightCard = ({
    children,
    className,
    spotlightColor = "rgba(124, 58, 237, 0.25)", // Default dev-purple with opacity
    onMouseMove,
    onMouseLeave,
    ...props
}: SpotlightCardProps) => {
    const overlayRef = useRef<HTMLDivElement>(null)

    // The gradient is declared once in the overlay's style and only the two
    // CSS variables change per mouse move, so the browser does not re-parse a
    // new background string on every event.
    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const overlay = overlayRef.current
        if (overlay) {
            const rect = e.currentTarget.getBoundingClientRect()
            overlay.style.setProperty("--spot-x", `${e.clientX - rect.left}px`)
            overlay.style.setProperty("--spot-y", `${e.clientY - rect.top}px`)
            overlay.style.opacity = "1"
        }
        // Caller handlers are chained rather than spread over ours, which used to
        // silently disable the spotlight whenever a caller passed one.
        onMouseMove?.(e)
    }

    const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
        if (overlayRef.current) overlayRef.current.style.opacity = "0"
        onMouseLeave?.(e)
    }

    return (
        <div
            {...props}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={cn(
                "relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50",
                className
            )}
        >
            <div
                ref={overlayRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at var(--spot-x, 0px) var(--spot-y, 0px), ${spotlightColor}, transparent 40%)`,
                }}
            />
            <div className="relative h-full">{children}</div>
        </div>
    )
}
