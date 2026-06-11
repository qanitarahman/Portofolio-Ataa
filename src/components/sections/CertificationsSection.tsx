import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
    {
        title: "Generative Artificial Intelligence",
        issuer: "IDEA-AI (Institute for Data Innovation and Artificial Intelligence), Australia",
        date: "Dec 13, 2025",
        credentialId: "7792-1621-1474-3382",
        category: "Artificial Intelligence"
    },
    {
        title: "Cloud Computing Fundamentals",
        issuer: "IBM SkillsBuild",
        date: "",
        credentialId: "",
        category: "Cloud Computing"
    },
    {
        title: "Information Technology Fundamentals",
        issuer: "IBM SkillsBuild",
        date: "",
        credentialId: "",
        category: "Information Technology"
    }
];

export default function CertificationsSection() {
    return (
        <section id="certifications" className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Certifications
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Professional certifications and achievements
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <div className="text-primary p-2 bg-primary/10 rounded-lg">
                                    <Award className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded mb-2">
                                        {cert.category}
                                    </span>
                                    <h3 className="font-semibold text-foreground text-sm mb-2">
                                        {cert.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-1">
                                        {cert.issuer}
                                    </p>
                                    {(cert.date || cert.credentialId) && (
                                        <p className="text-muted-foreground text-xs">
                                            {[cert.date, cert.credentialId ? `ID: ${cert.credentialId}` : ""].filter(Boolean).join(" • ")}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}