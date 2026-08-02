export interface ProjectResult {
    metric: string
    value: string
}

export interface Project {
    title: string
    description: string
    fullDescription: string
    technologies: string[]
    duration: string
    teamSize: string
    role: string
    images: string[]
    demoVideo: string
    features: string[]
    results: ProjectResult[]
    color: string
}
