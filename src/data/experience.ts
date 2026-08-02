export interface Experience {
    company: string
    position: string
    duration: string
    location: string
    description: string
    achievements: string[]
    tags: string[]
}

export const experiences: Experience[] = [
    {
        company: "CLINITER CO., LTD.",
        position: "Software Tester",
        duration: "May 2023 - Present",
        location: "Thailand",
        description: "Ensuring system quality through comprehensive manual and automated testing strategies.",
        achievements: [
            "Analyze requirements and design test cases based on business and system requirements",
            "Perform manual testing (Functional, UI, Regression) to ensure system quality",
            "Identify, log, and track defects using defect tracking tools",
            "Execute API testing and validate data accuracy using SQL queries",
            "Support automation testing and perform re-testing",
        ],
        tags: ["Manual Testing", "API Testing", "SQL", "Regression", "Defect Tracking"],
    },
    {
        company: "Pruksa Real Estate",
        position: "Application Support",
        duration: "Feb 2021 - Oct 2021",
        location: "Thailand",
        description: "Provided technical support and user management for internal enterprise applications.",
        achievements: [
            "Provide information and respond to user inquiries via phone",
            "Manage user permissions for internal applications",
            "Troubleshoot and support SAP and B2B system usage",
        ],
        tags: ["SAP Support", "User Management", "Troubleshooting", "B2B Systems"],
    },
    {
        company: "Advanced Contact Center",
        position: "Call Center Ais Fibre Info",
        duration: "Nov 2016 - Mar 2017",
        location: "Thailand",
        description: "Delivered excellence in customer service and technical information support.",
        achievements: [
            "Provide application, promotion, and service coverage information",
            "Handle contract and equipment installation inquiries",
            "Deliver high-quality customer service excellence",
        ],
        tags: ["Customer Support", "Service Info", "Technical Support"],
    },
]
