import { useState } from "react"
import { X, Play, Calendar, Users, Award, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog"
import type { Project } from "@/types/project"

export type ProjectModalTab = "images" | "demo"

interface ProjectModalProps {
    project: Project
    isOpen: boolean
    onClose: () => void
    initialTab?: ProjectModalTab
    /** Forwarded to Radix: decides where focus goes once the dialog closes. */
    onCloseAutoFocus?: (event: Event) => void
}

export const ProjectModal = ({ project, isOpen, onClose, initialTab = "images", onCloseAutoFocus }: ProjectModalProps) => {
    const [activeTab, setActiveTab] = useState<ProjectModalTab>(initialTab)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    // Fall back to the placeholder so a project without screenshots still renders
    // a sensible "1 / 1" instead of "1 / 0".
    const images = project.images.length > 0 ? project.images : ["/placeholder.svg"]
    const imageCount = images.length

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose() }}>
            {/* Radix renders its own close button as a direct child of DialogContent;
                hide it because the header below already provides a styled one. */}
            <DialogContent
                onCloseAutoFocus={onCloseAutoFocus}
                className="max-w-5xl w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-h-[90vh] p-0 gap-0 flex flex-col overflow-hidden
                    bg-zinc-950 border-zinc-800 rounded-2xl shadow-2xl [&>button]:hidden"
            >
                {/* Header */}
                <div className="flex justify-between items-start gap-4 p-4 sm:p-6 border-b border-zinc-800 bg-zinc-900/50">
                    {/* Plain inline text (not flex) so a long title wraps naturally and
                        the "()" stays attached to its last word on small screens. */}
                    <DialogTitle className="min-w-0 text-xl sm:text-2xl font-bold text-white leading-snug">
                        <span className="text-dev-purple mr-2">func</span>
                        {project.title}
                        <span className="text-zinc-500">()</span>
                    </DialogTitle>
                    <DialogClose asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 -mr-2 -mt-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full"
                        >
                            <X size={24} />
                            <span className="sr-only">Close</span>
                        </Button>
                    </DialogClose>
                </div>

                <DialogDescription className="sr-only">{project.description}</DialogDescription>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8">
                    {/* Media Section */}
                    <div className="space-y-4">
                        <div className="flex space-x-4 mb-4">
                            <button
                                type="button"
                                onClick={() => setActiveTab("images")}
                                aria-pressed={activeTab === "images"}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "images" ? "bg-dev-purple text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-800"}`}
                            >
                                Screenshots
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab("demo")}
                                aria-pressed={activeTab === "demo"}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "demo" ? "bg-dev-purple text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-800"}`}
                            >
                                Live Demo
                            </button>
                        </div>

                        <div className="aspect-video bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 relative group">
                            {activeTab === "images" ? (
                                <>
                                    <img
                                        src={images[currentImageIndex]}
                                        alt={`${project.title} screenshot ${currentImageIndex + 1} of ${imageCount}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Navigation */}
                                    {imageCount > 1 && (
                                        <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                            <button
                                                type="button"
                                                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + imageCount) % imageCount)}
                                                aria-label="Previous screenshot"
                                                className="p-2 bg-black/50 text-white rounded-full backdrop-blur hover:bg-black/70"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % imageCount)}
                                                aria-label="Next screenshot"
                                                className="p-2 bg-black/50 text-white rounded-full backdrop-blur hover:bg-black/70"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 text-white text-xs rounded-full backdrop-blur font-mono">
                                        {currentImageIndex + 1} / {imageCount}
                                    </div>
                                </>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-500 bg-zinc-900">
                                    {project.demoVideo ? (
                                        <video src={project.demoVideo} controls preload="metadata" className="w-full h-full" />
                                    ) : (
                                        <div className="text-center">
                                            <Play className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                            <p>Demo Video Not Available</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {activeTab === "images" && imageCount > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2">
                                {images.map((img, idx) => (
                                    <button
                                        type="button"
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        aria-label={`Show screenshot ${idx + 1}`}
                                        aria-current={currentImageIndex === idx}
                                        className={`w-20 h-12 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all ${currentImageIndex === idx ? "border-dev-purple" : "border-transparent opacity-50 hover:opacity-100"}`}
                                    >
                                        <img
                                            src={img}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Project Overview</h3>
                                <p className="text-zinc-400 leading-relaxed">{project.fullDescription}</p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {project.features.map((feature, i) => (
                                        <div key={i} className="flex items-start text-sm text-zinc-300">
                                            <CheckCircle className="w-4 h-4 text-dev-green mr-2 mt-0.5 flex-shrink-0" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 space-y-4">
                                <div className="flex items-center text-sm">
                                    <Calendar className="w-4 h-4 text-dev-purple mr-3" />
                                    <div>
                                        <div className="text-zinc-500">Duration</div>
                                        <div className="text-white font-medium">{project.duration}</div>
                                    </div>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Users className="w-4 h-4 text-dev-cyan mr-3" />
                                    <div>
                                        <div className="text-zinc-500">Team Size</div>
                                        <div className="text-white font-medium">{project.teamSize}</div>
                                    </div>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Award className="w-4 h-4 text-yellow-500 mr-3" />
                                    <div>
                                        <div className="text-zinc-500">Role</div>
                                        <div className="text-white font-medium">{project.role}</div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Tech Stack</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <Badge key={tech} variant="secondary" className="bg-zinc-800 text-zinc-300">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
