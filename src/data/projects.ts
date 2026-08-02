import type { Project } from "@/types/project"

// TODO: these are still the placeholder projects that shipped with the template.
// They claim roles and team sizes that do not match the Experience section, so
// replace them with real work before sharing this portfolio.
export const projects: Project[] = [
    {
        title: "E-commerce Automation Suite",
        description: "End-to-end automated testing for an e-commerce platform using Playwright and TypeScript.",
        fullDescription: "Built a complete end-to-end testing framework for a major e-commerce platform. The framework covers critical user journeys including registration, product browsing, and checkout. Features data-driven testing and CI/CD integration.",
        technologies: ["Playwright", "TypeScript", "CI/CD", "Docker", "GitHub Actions"],
        duration: "6 months",
        teamSize: "4 QA Engineers",
        role: "Lead QA Engineer",
        images: ["/placeholder.svg?height=400&width=600&text=E-commerce+Dashboard"],
        demoVideo: "",
        features: ["Cross-browser testing", "Data-driven scenarios", "Visual regression testing", "API testing integration"],
        results: [{ metric: "Coverage", value: "95%" }, { metric: "Time Saved", value: "60%" }],
        color: "dev-purple",
    },
    {
        title: "API Testing Framework",
        description: "REST API validation framework built with Postman and Newman.",
        fullDescription: "Robust API testing framework including automated execution, data validation, and performance benchmarking.",
        technologies: ["Postman", "Newman", "JavaScript", "Node.js"],
        duration: "3 months",
        teamSize: "2 QA Engineers",
        role: "Senior QA Engineer",
        images: ["/placeholder.svg?height=400&width=600&text=API+Testing"],
        demoVideo: "",
        features: ["REST API coverage", "Auth testing", "Schema validation", "Performance testing"],
        results: [{ metric: "Endpoints", value: "200+" }, { metric: "Automation", value: "100%" }],
        color: "dev-cyan",
    },
    {
        title: "Mobile App Testing Framework",
        description: "Cross-platform mobile testing with Appium and Python.",
        fullDescription: "Comprehensive mobile testing framework supporting both iOS and Android platforms using Appium and Python with device farm integration.",
        technologies: ["Appium", "Python", "Selenium Grid", "BrowserStack"],
        duration: "5 months",
        teamSize: "5 QA Engineers",
        role: "Mobile Test Architect",
        images: ["/placeholder.svg?height=400&width=600&text=Mobile+Testing"],
        demoVideo: "",
        features: ["iOS & Android support", "Device farm integration", "Parallel execution", "Gesture testing"],
        results: [{ metric: "Devices", value: "50+" }, { metric: "Speedup", value: "70%" }],
        color: "dev-green",
    },
]
