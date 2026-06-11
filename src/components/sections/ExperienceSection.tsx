import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const experiences = [
    {
        title: "Head of Event Division — Legislative Academic Program",
        company: "DPM FILKOM, Universitas Brawijaya",
        location: "Malang, East Java, Indonesia",
        period: "Apr 2026 – Present",
        description: "Led event planning and execution for legislative academic programs within DPM FILKOM.",
        achievements: [
            "Led event planning and execution for legislative academic programs",
            "Coordinated team responsibilities and event timelines",
            "Supervised event preparation and on-site operations"
        ]
    },
    {
        title: "Event Staff — ITFest 2026",
        company: "KBMDSI FILKOM, Universitas Brawijaya",
        location: "Malang, East Java, Indonesia",
        period: "Apr 2026 – Present",
        description: "Assisted in planning and coordinating event activities for ITFest 2026.",
        achievements: [
            "Assisted in planning and coordinating event activities",
            "Supported operational flow and committee coordination",
            "Ensured smooth execution of event programs"
        ]
    },
    {
        title: "Expert Staff of Information Division",
        company: "DPM FILKOM, Universitas Brawijaya",
        location: "Malang, East Java, Indonesia",
        period: "Mar 2024 – Present",
        description: "Managing organizational information dissemination and publication needs for DPM FILKOM.",
        achievements: [
            "Assisted in managing organizational information dissemination and publication needs",
            "Supported internal communication and coordination of division programs",
            "Collaborated with the team to ensure timely delivery of organizational information"
        ]
    },
    {
        title: "Junior Staff — Media and Communication Division",
        company: "DPM FILKOM, Universitas Brawijaya",
        location: "Malang, East Java, Indonesia",
        period: "Aug 2025 – Dec 2025",
        description: "Supported media operations and event coordination for DPM FILKOM.",
        achievements: [
            "Supported technical operations during competition and events",
            "Coordinated participants and ensured smooth event flow",
            "Assisted in on-site event operations"
        ]
    },
    {
        title: "Event Staff — Muhadharoh Gabungan",
        company: "Insan Cendekia Boarding School",
        location: "Payakumbuh",
        period: "Aug 2024 – Jan 2025",
        description: "Supported technical operations and coordination during the Muhadharoh Gabungan event.",
        achievements: [
            "Supported technical operations during event activities",
            "Coordinated participants and ensured smooth execution flow",
            "Assisted committee in handling on-site event operations"
        ]
    },
    {
        title: "Vice Coordinator — Foreign Language Tutor Team",
        company: "Insan Cendekia Boarding School",
        location: "Payakumbuh",
        period: "Aug 2023 – Jul 2024",
        description: "Coordinated tutor activities and supported language learning programs.",
        achievements: [
            "Coordinated tutor activities and internal team communication",
            "Assisted in organizing language learning programs and educational activities",
            "Supported planning to ensure smooth program execution"
        ]
    },
    {
        title: "Broadcast Team Member",
        company: "Insan Cendekia Boarding School",
        location: "Payakumbuh",
        period: "Aug 2023 – Jul 2024",
        description: "Managed information dissemination through broadcast communication channels.",
        achievements: [
            "Managed information dissemination through broadcast communication",
            "Supported media communication and organizational documentation",
            "Ensured timely delivery of information to members"
        ]
    },
    {
        title: "Media & Design Staff — Program Demokrasi P5",
        company: "Insan Cendekia Boarding School",
        location: "Payakumbuh",
        period: "Aug 2023 – Jul 2024",
        description: "Created publication materials and visual content for the P5 Democracy Program.",
        achievements: [
            "Created publication materials and event documentation",
            "Collaborated to improve information delivery and audience engagement",
            "Maintained visual consistency across publications"
        ]
    },
    {
        title: "Technical Competition Staff — Class Meeting",
        company: "Insan Cendekia Boarding School",
        location: "Payakumbuh",
        period: "Aug 2023 – Jul 2024",
        description: "Supported technical operations during Class Meeting competition events.",
        achievements: [
            "Supported technical operations during competition events",
            "Coordinated participants and ensured smooth competition flow",
            "Assisted committee in on-site event execution"
        ]
    },
    {
        title: "Administration Assistant",
        company: "Dayat Cellular",
        location: "Padang",
        period: "Jun 2022 – Nov 2024",
        description: "Managed inventory records, sales reports, and financial documentation.",
        achievements: [
            "Managed inventory records and sales reports (daily, weekly, monthly)",
            "Prepared financial documentation and bank deposits using Excel",
            "Maintained transaction tracking for 200+ transactions per week"
        ]
    }
];

export default function ExperienceSection() {
    return (
        <section id="experience" className="py-20 bg-muted/20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Experience
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        My organizational and professional journey
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="bg-card p-6 rounded-lg shadow-sm border-l-4 border-primary"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                                    <p className="text-primary font-medium">{exp.company}</p>
                                </div>
                                <div className="flex flex-col md:items-end text-sm text-muted-foreground mt-2 md:mt-0">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {exp.period}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        {exp.location}
                                    </div>
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-4">{exp.description}</p>
                            <ul className="space-y-2">
                                {exp.achievements.map((achievement, achIndex) => (
                                    <li key={achIndex} className="flex items-start gap-2">
                                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="text-muted-foreground">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
