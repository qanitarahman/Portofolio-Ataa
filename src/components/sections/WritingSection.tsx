import { motion } from "framer-motion";
import { BookOpen, PenLine } from "lucide-react";

const writings = [
    {
        title: "Breaking News",
        type: "Novel Manuscript",
        status: "Ongoing",
        period: "Jun 2023 – Present",
        description: "Fiction manuscript exploring love, ambition, and human relationships. Focused on character-driven storytelling and emotional development."
    },
    {
        title: "Just A Stranger",
        type: "Novel Manuscript",
        status: "Ongoing",
        period: "Jun 2024 – Present",
        description: "Story about love, loss, and emotional conflict shaped by the past. Explores identity, relationships, and difficult choices."
    },
    {
        title: "Selamat Merayakan Kegagalan, Ayah",
        type: "Literary Prose Collection",
        status: "Ongoing",
        period: "Jun 2025 – Present",
        description: "Reflective prose exploring family, expectations, failure, and acceptance. Personal narrative on growth through imperfection."
    },
    {
        title: "Petals the Wind Took from Me",
        type: "Poetry Collection",
        status: "Ongoing",
        period: "Jun 2026 – Present",
        description: "Poetry collection exploring memory, longing, and self-reflection. Focused on expressive emotional storytelling."
    }
];

export default function WritingSection() {
    return (
        <section id="writing" className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur text-sm text-muted-foreground mb-6">
                        <PenLine className="w-4 h-4 text-primary" />
                        Creative Writing
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Writing Works
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Personal literary projects exploring human emotion, identity, and relationships.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {writings.map((work, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative rounded-xl border border-border/50 bg-card/60 backdrop-blur p-8 hover:border-primary/40 transition"
                        >
                            <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 group-hover:opacity-100 transition" />

                            <div className="relative flex items-start gap-4 mb-4">
                                <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-foreground mb-1">
                                        {work.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                                            {work.type}
                                        </span>
                                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                                            {work.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="relative text-muted-foreground mb-3">
                                {work.description}
                            </p>

                            <p className="relative text-xs text-muted-foreground">
                                {work.period}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
