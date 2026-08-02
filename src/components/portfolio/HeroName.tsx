import { useTypewriter } from "@/hooks/use-typewriter"

const FULL_NAME = "Khwanchai Sopa"
const GRADIENT_FROM = "Khwanchai".length

// Hoisted so the array identity is stable across renders and the typewriter
// effect is not torn down and rebuilt on every keystroke.
const WORDS = [FULL_NAME]

export const HeroName = () => {
    const displayText = useTypewriter({
        words: WORDS,
        typingSpeed: 100,
        deletingSpeed: 70,
        pauseTime: 3000,
    })

    return (
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white animate-fade-in-up delay-100 min-h-[1.2em] leading-tight">
            {/* The typewriter starts empty, which leaves the page's only h1 blank for
                screen readers and crawlers. Keep the real name in the DOM and treat
                the animation as a purely visual layer. */}
            <span className="sr-only">{FULL_NAME}</span>
            <span aria-hidden="true">
                {displayText.slice(0, GRADIENT_FROM)}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-dev-purple to-dev-cyan">
                    {displayText.slice(GRADIENT_FROM)}
                </span>
                <span className="animate-blink ml-1 text-dev-cyan">|</span>
            </span>
        </h1>
    )
}
