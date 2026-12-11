import { lazy, Suspense, useRef, useState } from "react"
import { Play, Eye, Code2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SpotlightCard } from "./SpotlightCard"
import type { Project } from "@/types/project"
import type { ProjectModalTab } from "./ProjectModal"
import { projects } from "@/data/projects"

// The modal (and the Radix Dialog code it pulls in) is only needed after a
// click, so it is split out of the initial bundle. Hovering or focusing a card
// starts the download early so the first open does not wait on the network.
const loadProjectModal = () => import("./ProjectModal")
const ProjectModal = lazy(() => loadProjectModal().then((m) => ({ default: m.ProjectModal })))

// Every class name must appear here as a complete literal string.
// Tailwind scans source as plain text, so composed names like `${colors.bg}/20`
// are never generated and silently render as no style.
// Hoisted to module scope: the values are static, so there is no reason to
// rebuild them on every render.
const COLOR_CLASSES = {
    "dev-cyan": { border: "hover:border-dev-cyan/60", text: "text-dev-cyan", titleHover: "group-hover:text-dev-cyan", bg: "bg-dev-cyan", badgeBg: "bg-dev-cyan/20", glow: "rgba(34, 211, 238, 0.3)" },
    "dev-green": { border: "hover:border-dev-green/60", text: "text-dev-green", titleHover: "group-hover:text-dev-green", bg: "bg-dev-green", badgeBg: "bg-dev-green/20", glow: "rgba(34, 197, 94, 0.3)" },
    "dev-purple": { border: "hover:border-dev-purple/60", text: "text-dev-purple", titleHover: "group-hover:text-dev-purple", bg: "bg-dev-purple", badgeBg: "bg-dev-purple/20", glow: "rgba(124, 58, 237, 0.3)" },
} as const

const getColorClass = (color: string) =>
    COLOR_CLASSES[color as keyof typeof COLOR_CLASSES] ?? COLOR_CLASSES["dev-purple"]

interface ModalState {
    project: Project
    tab: ProjectModalTab
    /** Bumped on every open so the modal remounts with fresh tab/screenshot state. */
    openId: number
}

export const Projects = () => {
    const [modal, setModal] = useState<ModalState | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    // Radix only restores focus to a <DialogTrigger>, and this modal is opened
    // from the cards instead, so without this keyboard focus fell back to <body>
    // on close and the user lost their place on the page.
    const returnFocusRef = useRef<HTMLElement | null>(null)

    const openProjectModal = (project: Project, tab: ProjectModalTab = "images") => {
        returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
        setModal((prev) => ({ project, tab, openId: (prev?.openId ?? 0) + 1 }))
        setIsModalOpen(true)
    }

    return (
        <section id="projects" className="py-20 bg-zinc-950">
            <div className="container px-4 mx-auto">
                {/* Section Header */}
                <div className="mb-16 flex flex-col items-center text-center">
                    <h2 className="text-4xl font-bold text-white mb-4 flex items-center">
                        <span className="text-dev-cyan mr-2">./</span>Featured Works
                    </h2>
                    <p className="text-zinc-400 max-w-2xl">
                        Selected projects demonstrating technical expertise in QA automation.
                    </p>
                </div>

                {/* Projects Container */}
                <div className="border border-zinc-800 bg-zinc-950/50 rounded-xl overflow-hidden">
                    {/* Window Header */}
                    <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-4">
                        <div className="flex items-center justify-center space-x-2 text-sm font-mono">
                            <Code2 className="w-4 h-4 text-dev-cyan" />
                            <span className="text-zinc-400">Project Portfolio</span>
                        </div>
                    </div>

                    {/* Projects Grid */}
                    <div className="p-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.map((project, index) => {
                                const colors = getColorClass(project.color)
                                return (
                                    <SpotlightCard
                                        key={project.title}
                                        className={`group relative bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden 
                                            ${colors.border} hover:bg-zinc-800/60
                                            transition-all duration-300 cursor-pointer`}
                                        spotlightColor={colors.glow}
                                        onClick={() => openProjectModal(project)}
                                        onPointerEnter={loadProjectModal}
                                        onFocus={loadProjectModal}
                                    >
                                        {/* Image Section */}
                                        <div className="relative aspect-video overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent z-10" />
                                            <img
                                                src={project.images[0]}
                                                alt={project.title}
                                                width={600}
                                                height={338}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                            />
                                            {/* Hover Overlay. Also revealed while a button inside has
                                                keyboard focus, so keyboard users can see what they tab onto. */}
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 transition-opacity z-20 flex items-center justify-center">
                                                <div className="flex gap-3">
                                                    {/* No handler of its own: the click bubbles to the card. */}
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        aria-label={`View details: ${project.title}`}
                                                        className={`${colors.bg} hover:opacity-90 text-white`}
                                                    >
                                                        <Eye className="w-4 h-4 mr-2" />
                                                        View Details
                                                    </Button>
                                                    {project.demoVideo && (
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            aria-label={`Watch demo: ${project.title}`}
                                                            className="border-white/20 text-white hover:bg-white/10"
                                                            onClick={(e) => {
                                                                // Open straight onto the demo tab instead of
                                                                // letting the card open the screenshots.
                                                                e.stopPropagation()
                                                                openProjectModal(project, "demo")
                                                            }}
                                                        >
                                                            <Play className="w-4 h-4 mr-2" />
                                                            Demo
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                            {/* Project Number Badge */}
                                            <div className={`absolute top-3 left-3 z-30 px-2 py-1 rounded-md ${colors.badgeBg} border border-current ${colors.text} text-xs font-mono`}>
                                                #{String(index + 1).padStart(2, '0')}
                                            </div>
                                        </div>

                                        {/* Content Section */}
                                        <div className="p-5">
                                            <h3 className={`text-lg font-bold text-white mb-2 ${colors.titleHover} transition-colors flex items-center`}>
                                                {project.title}
                                                <ChevronRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </h3>
                                            <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                                            {/* Technologies */}
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.slice(0, 3).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-xs px-2 py-1 bg-zinc-800/80 text-zinc-300 rounded border border-zinc-700/50 font-mono"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.technologies.length > 3 && (
                                                    <span className="text-xs px-2 py-1 text-zinc-500 font-mono">
                                                        +{project.technologies.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mounted only once a project has been opened. It stays mounted after
                closing so the close animation can play; openId remounts it on the
                next open so tab/screenshot state never carries over. */}
            {modal && (
                <Suspense fallback={null}>
                    <ProjectModal
                        key={modal.openId}
                        project={modal.project}
                        initialTab={modal.tab}
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onCloseAutoFocus={(event) => {
                            event.preventDefault()
                            returnFocusRef.current?.focus()
                        }}
                    />
                </Suspense>
            )}
        </section>
    )
}
