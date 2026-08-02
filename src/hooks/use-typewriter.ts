import { useState, useEffect } from "react"
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion"

interface TypewriterOptions {
    words: string[]
    typingSpeed?: number
    deletingSpeed?: number
    pauseTime?: number
}

export const useTypewriter = ({
    words,
    typingSpeed = 150,
    deletingSpeed = 100,
    pauseTime = 2000,
}: TypewriterOptions) => {
    const [text, setText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)
    const [wordIndex, setWordIndex] = useState(0)
    const prefersReducedMotion = usePrefersReducedMotion()

    const currentWord = words[wordIndex % words.length]

    useEffect(() => {
        if (prefersReducedMotion) return

        // Every branch schedules its state change on a timer. Calling setState
        // synchronously in the effect body would trigger a cascading re-render.
        let timer: ReturnType<typeof setTimeout>

        if (!isDeleting && text === currentWord) {
            // Finished typing, hold the full word before deleting.
            timer = setTimeout(() => setIsDeleting(true), pauseTime)
        } else if (isDeleting && text === "") {
            // Finished deleting, advance to the next word.
            timer = setTimeout(() => {
                setIsDeleting(false)
                setWordIndex((prev) => prev + 1)
            }, typingSpeed)
        } else {
            timer = setTimeout(
                () =>
                    setText((prev) =>
                        isDeleting
                            ? currentWord.substring(0, prev.length - 1)
                            : currentWord.substring(0, prev.length + 1)
                    ),
                isDeleting ? deletingSpeed : typingSpeed
            )
        }

        return () => clearTimeout(timer)
    }, [text, isDeleting, currentWord, typingSpeed, deletingSpeed, pauseTime, prefersReducedMotion])

    // Reduced motion: show the finished word instead of animating toward it.
    return prefersReducedMotion ? currentWord : text
}
