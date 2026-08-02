/**
 * Scrolls to a section by id, falling back to an instant jump for visitors who
 * asked for reduced motion. CSS `scroll-behavior` does not affect programmatic
 * `scrollIntoView`, so the preference has to be checked here explicitly.
 */
export const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" })
}
