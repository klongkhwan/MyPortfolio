import { Navbar } from "@/components/portfolio/Navbar"
import { Hero } from "@/components/portfolio/Hero"
import { About } from "@/components/portfolio/About"
import { Experience } from "@/components/portfolio/Experience"
import { Skills } from "@/components/portfolio/Skills"
import { Projects } from "@/components/portfolio/Projects"
import { Contact } from "@/components/portfolio/Contact"
import { Footer } from "@/components/portfolio/Footer"

function App() {
  return (
    // Navbar and Footer sit outside <main> so the nav, main and contentinfo
    // landmarks are siblings, as screen-reader landmark navigation expects.
    <div className="min-h-screen bg-black text-white selection:bg-dev-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
