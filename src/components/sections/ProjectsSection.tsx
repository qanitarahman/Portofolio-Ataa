import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const linkIcons = {
  github: Github,
  live: ExternalLink,
};

const projects = [
    {
        title: "Laundry Management System",
        description: "Web-based laundry management system built as a team project. Led planning, task distribution, and development progress.",
        technologies: ["PHP", "HTML", "CSS", "npm"],
        role: "Project Leader",
        period: "May 2026 – Jun 2026",
        image: "/Laundry Management System.png",
        links: [
            { type: "github", url: "https://github.com/qanitarahman", label: "Code" }
        ]
    },
    {
        title: "FreshWash",
        description: "Responsive laundry service website with focus on clean UI/UX design. Directed design decisions and coordinated team workflow.",
        technologies: ["HTML", "CSS", "Responsive Design"],
        role: "Project Leader",
        period: "Apr 2026 – Jun 2026",
        image: "/Freshwash.png",
        links: [
            { type: "github", url: "https://github.com/qanitarahman", label: "Code" }
        ]
    },
    {
        title: "FikomTravelApp",
        description: "Java-based desktop travel application developed collaboratively. Contributed to UI development using Java Swing and OOP concepts.",
        technologies: ["Java", "Java Swing", "OOP"],
        role: "Team Member",
        period: "Mar 2026 – May 2026",
        image: "/filkomtravel.png",
        links: [
            { type: "github", url: "https://github.com/qanitarahman", label: "Code" }
        ]
    },
    {
        title: "Antologi Sastra",
        description: "Collaborative literary anthology project. Contributed poetry, prose, and short stories, and participated in editorial discussions.",
        technologies: ["Content Writing", "Editorial", "Creative Writing"],
        role: "Contributing Writer",
        period: "Nov 2023 – Jul 2024",
        links: []
    },
    {
        title: "Umma Homedress Branding & Social Media",
        description: "Developed brand identity for Umma Homedress including social media presence, content direction, and brand communication. Contributed to brand positioning, tagline development, and visual content planning.",
        technologies: ["Branding", "Social Media", "Content Development", "Visual Planning"],
        role: "Branding & Content Developer",
        period: "2025 – Present",
        links: []
    },
    {
        title: "DPM FILKOM Company Profile Scriptwriting",
        description: "Wrote the script for DPM FILKOM's company profile video. Structured organizational information into a clear and engaging narrative, collaborating with the production team to align communication objectives.",
        technologies: ["Scriptwriting", "Copywriting", "Content Strategy"],
        role: "Script Writer",
        period: "2026",
        links: []
    },
];

export default function ProjectsSection() {
    return (
        <section id="projects" className="py-20 bg-muted/20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        My Projects
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Academic and collaborative projects I've worked on
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            {project.image && (
                                <div className="relative aspect-video overflow-hidden rounded-t-lg border bg-card">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                            )}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-semibold text-foreground">
                                        {project.title}
                                    </h3>
                                    {project.period && (
                                        <span className="text-xs text-muted-foreground ml-2 shrink-0">
                                            {project.period}
                                        </span>
                                    )}
                                </div>
                                {project.role && (
                                    <p className="text-sm text-primary font-medium mb-2">
                                        {project.role}
                                    </p>
                                )}
                                <p className="text-muted-foreground mb-4">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-2 py-1 bg-primary/10 text-primary text-sm rounded"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                {project.links.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {project.links.map((link, i) => {
                                            const Icon = linkIcons[link.type as keyof typeof linkIcons] || ExternalLink;
                                            return (
                                                <Button key={i} size="sm" variant="outline" asChild>
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                                        <Icon className="h-4 w-4 mr-2" />
                                                        {link.label}
                                                    </a>
                                                </Button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
