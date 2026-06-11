import { motion } from "framer-motion";
import { Code2, Megaphone, Users, MessageCircle } from "lucide-react";

const skillCategories = [
  {
    title: "Development",
    icon: Code2,
    description: "Core technical skills for building web and software solutions.",
    skills: ["HTML", "CSS", "PHP", "Java", "Responsive Web Design", "Basic Database Management", "Git & GitHub", "Microsoft Excel"],
  },
  {
    title: "Design & Media",
    icon: Megaphone,
    description: "Media management and content creation for digital communication.",
    skills: ["Content Writing", "Social Media Management", "Documentation", "Information Management"],
  },
  {
    title: "Leadership & Management",
    icon: Users,
    description: "Organizational and event management capabilities.",
    skills: ["Event Planning", "Team Coordination", "Project Management", "Leadership", "Administrative Management"],
  },
  {
    title: "Communication & Collaboration",
    icon: MessageCircle,
    description: "Interpersonal and professional soft skills.",
    skills: ["Public Communication", "Teamwork", "Problem Solving", "Time Management", "Adaptability", "Attention to Detail", "Continuous Learning"],
  },
];

export default function SkillsDetailSection() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground">
            A snapshot of the technologies, tools, and disciplines I actively work with.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
