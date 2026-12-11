import {
    Zap, Monitor, ClipboardCheck, BarChart3, Database, RefreshCcw,
    Brain, FileSearch, MessageSquare, Eye, FileText, Users, Sparkles,
    type LucideIcon,
} from "lucide-react"

export interface TestingTool {
    name: string
    /** Self-rated proficiency, rendered as a progress bar. */
    level: number
    icon: string
    desc: string
}

export interface DevTool {
    name: string
    icon: string
}

export interface ExpertiseArea {
    name: string
    icon: LucideIcon
    color: string
    desc: string
}

export interface SoftSkill {
    name: string
    icon: LucideIcon
}

export const testingTools: TestingTool[] = [
    { name: "Playwright", level: 90, icon: "/icons/icon-playwright.svg", desc: "E2E Testing" },
    { name: "Postman", level: 92, icon: "/icons/icon-postman.svg", desc: "API Testing" },
    { name: "Navicat", level: 87, icon: "/icons/icon-navicat.svg", desc: "Database Management" },
]

export const devTools: DevTool[] = [
    // 112px WebP (~3 KB) rasterised from icon_antigravity.svg, which embeds
    // ~2.4 MB of base64 PNGs and was by far the heaviest request on the page.
    { name: "Antigravity", icon: "/icons/icon-antigravity.webp" },
    { name: "VS Code", icon: "/icons/icon-vscode.svg" },
    { name: "Bitbucket", icon: "/icons/icon-bitbucket.svg" },
    { name: "Jira", icon: "/icons/icon-jira.svg" },
    { name: "Confluence", icon: "/icons/icon-conflue.svg" },
    { name: "Robot Framework", icon: "/icons/icon-robotframework.svg" },
]

export const testingExpertise: ExpertiseArea[] = [
    { name: "API Testing", icon: Zap, color: "text-yellow-400", desc: "REST, GraphQL, WebSocket" },
    { name: "UI Automation", icon: Monitor, color: "text-dev-cyan", desc: "Browser Automation" },
    { name: "Manual Testing", icon: ClipboardCheck, color: "text-dev-green", desc: "Exploratory & Functional" },
    { name: "Performance Testing", icon: BarChart3, color: "text-orange-400", desc: "Load & Stress Testing" },
    { name: "Database Testing", icon: Database, color: "text-dev-purple", desc: "Data Validation & SQL" },
    { name: "Regression Testing", icon: RefreshCcw, color: "text-pink-400", desc: "Automated Suites" },
]

export const softSkills: SoftSkill[] = [
    { name: "Analytical Thinking", icon: Brain },
    { name: "Problem Solving", icon: FileSearch },
    { name: "Communication", icon: MessageSquare },
    { name: "Attention to Detail", icon: Eye },
    { name: "Documentation", icon: FileText },
    { name: "Team Collaboration", icon: Users },
    { name: "Generative AI Skills", icon: Sparkles },
]
