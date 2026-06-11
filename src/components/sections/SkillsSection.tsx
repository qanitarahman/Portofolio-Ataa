import { motion } from "framer-motion";
import { Code, Megaphone, Users, MessageCircle } from "lucide-react";

const skills = [
    {
        icon: <Code className="h-6 w-6" />,
        title: "Development",
        description: "Building responsive websites and web applications using HTML, CSS, PHP, Java, and Git."
    },
    {
        icon: <Megaphone className="h-6 w-6" />,
        title: "Design & Media",
        description: "Content writing, social media management, documentation, and information management."
    },
    {
        icon: <Users className="h-6 w-6" />,
        title: "Leadership & Management",
        description: "Event planning, team coordination, project management, and administrative operations."
    },
    {
        icon: <MessageCircle className="h-6 w-6" />,
        title: "Communication",
        description: "Public communication, teamwork, problem solving, and adaptability in collaborative environments."
    }
];

export default function SkillsSection() {
    return (
        <section className="relative py-28 bg-muted/20 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        What I Do
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        I combine technical skills, organizational experience, and creative expression
                        to contribute meaningfully in every role I take.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -8 }}
                            transition={{ duration: 0.2, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="
                                group relative rounded-xl
                                bg-card/70 dark:bg-white/5
                                backdrop-blur-xl
                                border border-border/50
                                p-6
                                transition-all duration-500
                                hover:border-primary/40
                                hover:shadow-[0_0_40px_hsl(var(--primary)/0.15)]
                            "
                        >
                            <div className="
                                mb-5 inline-flex p-3 rounded-lg
                                bg-primary/10 text-primary
                                transition-all duration-500
                                group-hover:bg-primary/20
                                dark:group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.6)]
                            ">
                                {skill.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">{skill.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
