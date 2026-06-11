import Seo from '../components/Seo';
import {
    HeroSection,
    SkillsSection,
    AboutSection,
    ProjectsSection,
    SkillsDetailSection,
    ExperienceSection,
    CertificationsSection,
    ContactSection,
    CTASection,
    WritingSection
} from '@/components/sections';

export default function Home() {
    return (
        <>
            <Seo
                title="Qanita Rahman - Information Systems Student"
                description="Information Systems student at Universitas Brawijaya with a strong interest in communication, media management, and organizational development."
            />

            <HeroSection />
            <SkillsSection />
            <AboutSection />
            <ProjectsSection />
            <WritingSection />
            <SkillsDetailSection />
            <ExperienceSection />
            <CertificationsSection />
            <ContactSection />
            <CTASection />
        </>
    );
}
