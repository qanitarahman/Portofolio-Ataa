import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full -translate-x-1/2 -z-10" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Let's Work Together
          </h2>
          <p className="text-muted-foreground text-lg">
            Have a project or opportunity in mind? Feel free to reach out.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid gap-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="rounded-xl border border-border/50 bg-card/70 backdrop-blur-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Contact Info</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <Mail />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">qanitarahman24@student.ub.ac.id</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <Phone />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground">+62 823-1323-3406</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <MapPin />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">Indonesia — Remote friendly</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border/50 bg-card/70 backdrop-blur-xl p-8">
              <h3 className="text-2xl font-semibold mb-4">Connect</h3>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" asChild>
                  <a href="https://github.com/qanitarahman" target="_blank" rel="noopener noreferrer">GitHub</a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <a href="https://linkedin.com/in/qanitarahman" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
