import { useState, useEffect, useRef } from "react"
import { Menu, X, Terminal, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { scrollToSection as scrollTo } from "@/lib/scroll"

const MOBILE_MENU_ID = "mobile-nav-menu"

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
]

export const Navbar = () => {
  // Read the scroll position up front so a page loaded mid-scroll (refresh, deep
  // link) starts with the correct style instead of flashing the transparent one.
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 50)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    // passive: this listener never calls preventDefault, so the browser can
    // scroll without waiting on it.
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Dismiss the mobile menu on outside press or Escape, matching what people
  // expect from any other dropdown.
  useEffect(() => {
    if (!isMenuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  const goToSection = (id: string) => {
    scrollTo(id)
    setIsMenuOpen(false)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5",
        isScrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => goToSection("home")}
            aria-label="Khwanchai.port — back to top"
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-dev-purple/20 rounded-lg flex items-center justify-center border border-dev-purple/50 group-hover:bg-dev-purple/30 transition-all">
              <Terminal className="text-dev-purple w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Khwanchai<span className="text-dev-purple">.port</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => goToSection(item.id)}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
              >
                <span className="relative z-10">0{index + 1}. {item.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dev-purple group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="text-white hover:bg-white/10"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id={MOBILE_MENU_ID}
          className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-white/10 py-4 px-4 flex flex-col space-y-4 animate-in slide-in-from-top-5"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => goToSection(item.id)}
              className="text-left text-gray-300 hover:text-white py-2 px-4 rounded-lg hover:bg-white/5 transition-all flex items-center space-x-3"
            >
              <Code2 className="w-4 h-4 text-dev-purple" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
