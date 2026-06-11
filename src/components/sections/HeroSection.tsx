import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Text from "@/components/custom-ui/text";
import Particles from "@/components/custom-ui/particles";
import { ArrowRight, Download, Github, Linkedin, Mail, Instagram, Users, FolderOpen, PenLine, Clock } from "lucide-react";

const stats = [
    {
        number: "8+",
        label: "Organizational Roles",
        description: "Across campus & school",
        icon: <Users className="h-6 w-6 text-primary" />
    },
    {
        number: "6+",
        label: "Projects",
        description: "Web, software & creative",
        icon: <FolderOpen className="h-6 w-6 text-primary" />
    },
    {
        number: "4+",
        label: "Writing Works",
        description: "Ongoing manuscripts",
        icon: <PenLine className="h-6 w-6 text-primary" />
    },
    {
        number: "3+",
        label: "Years Experience",
        description: "Writing & organization",
        icon: <Clock className="h-6 w-6 text-primary" />
    }
];

export default function HeroSection() {
    return (
        <section className="relative w-full overflow-hidden space-bg dark:space-bg pt-[80px]">
            <div className="absolute inset-0">
                <Particles />
            </div>
            <div className="relative z-10">
                <div className="container mx-auto px-4 py-24 md:py-32">
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-4xl"
                        >
                            <div className="mb-6">
                                <Text
                                    label="Hello, I'm"
                                    className="text-xl md:text-2xl text-muted-foreground mb-2"
                                />
                                <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
                                    Qanita Rahman
                                </h1>
                                <Text
                                    label="Information Systems Student & Organizational Enthusiast"
                                    className="text-2xl md:text-3xl text-primary font-semibold"
                                />
                            </div>
                            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                                Information Systems student at Universitas Brawijaya with a strong interest in
                                communication, media management, and organizational development. Passionate about
                                connecting ideas and contributing through creativity.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                                <Button size="lg" variant="cyber" onClick={() => {
                                    const element = document.querySelector('#projects');
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }}>
                                    View My Work
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <a href="/cv/cv-aaa.pdf" download className="inline-block">
                                    <Button size="lg" variant="outline" className="glass">
                                        <Download className="mr-2 h-5 w-5" />
                                        Download CV
                                    </Button>
                                </a>
                            </div>
                            <div className="flex gap-4 justify-center">
                                <Button size="sm" variant="ghost" className="p-2 glass hover:neon" asChild>
                                    <a href="https://github.com/qanitarahman" target="_blank" rel="noopener noreferrer">
                                        <Github className="h-5 w-5" />
                                    </a>
                                </Button>
                                <Button size="sm" variant="ghost" className="p-2 glass hover:neon" asChild>
                                    <a href="https://www.instagram.com/qaniita._/" target="_blank" rel="noopener noreferrer">
                                        <Instagram className="h-5 w-5" />
                                    </a>
                                </Button>
                                <Button size="sm" variant="ghost" className="p-2 glass hover:neon" asChild>
                                    <a href="https://linkedin.com/in/qanitarahman" target="_blank" rel="noopener noreferrer">
                                        <Linkedin className="h-5 w-5" />
                                    </a>
                                </Button>
                                <Button size="sm" variant="ghost" className="p-2 glass hover:neon" onClick={() => {
                                    const element = document.querySelector('#contact');
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }}>
                                    <Mail className="h-5 w-5" />
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 w-full max-w-4xl"
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                    className="glass p-6 rounded-lg hover:shadow-md transition-all duration-300 hover:scale-105 dark:hover:neon"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="text-primary">{stat.icon}</div>
                                        <div className="text-3xl font-bold gradient-text">{stat.number}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="font-semibold text-foreground">{stat.label}</div>
                                        <div className="text-sm text-muted-foreground">{stat.description}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
