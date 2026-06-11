import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Heart, Sparkles } from "lucide-react";

const interests = [
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Communication",
    description: "I enjoy connecting people through clear, purposeful communication — whether in writing, media, or organizational settings."
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Continuous Learning",
    description: "From web development to event coordination, I constantly seek new skills and meaningful experiences."
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Creative Expression",
    description: "Writing is my way of processing the world — through fiction, prose, and poetry that explore human emotion."
  }
];

const stats = [
  { number: "8+", label: "Organizational Roles" },
  { number: "6+", label: "Projects" },
  { number: "4+", label: "Ongoing Writing Works" },
  { number: "3+", label: "Years of Experience" }
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 bg-background">
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-primary/10 blur-[140px] rounded-full -translate-x-1/2 -translate-y-1/2 -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur text-sm text-muted-foreground mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              About Me
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Connecting Ideas, People & Creativity
            </h2>

            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              I'm Qanita Rahman — an Information Systems student at Universitas Brawijaya
              who blends organizational skill with creative passion to build meaningful experiences.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 items-stretch mb-24">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex"
            >
              <div className="relative w-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-xl dark:shadow-[0_0_40px_hsl(var(--primary)/0.3)]">
                <img
                  src="/photo-qanita/DSC02436.JPG"
                  alt="Qanita Rahman"
                  className="absolute inset-0 w-full h-full object-cover object-[center_0%]"
                />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-muted-foreground leading-relaxed"
            >
              <p>
                I'm currently active in{" "}
                <span className="text-foreground font-medium">DPM FILKOM UB</span>, contributing
                as Expert Staff of the Information Division and leading the Event Division for
                the Legislative Academic Program.
              </p>
              <p>
                My background spans web development, event coordination, administration, and
                media management. I enjoy working in collaborative environments where I can
                contribute through both structure and creativity.
              </p>
              <p>
                Outside academics and organizations, I write fiction and literary prose —
                exploring human emotion, identity, and relationships through storytelling.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
              style={{ gridTemplateRows: "1fr 1fr" }}
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="relative rounded-xl border border-border/50 bg-card/60 backdrop-blur p-6 text-center overflow-hidden flex flex-col justify-center"
                >
                  <div className="absolute inset-0 bg-primary/5 opacity-0 hover:opacity-100 transition" />
                  <div className="relative text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="relative text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {interests.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-xl border border-border/50 bg-card/60 backdrop-blur p-8 hover:border-primary/40 transition"
              >
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition" />
                <div className="relative text-primary mb-4">{item.icon}</div>
                <h3 className="relative text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="relative text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
