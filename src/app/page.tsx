import Navbar             from "@/components/Navbar";
import HeroSection        from "@/components/HeroSection";
import AboutSection       from "@/components/AboutSection";
import SkillsSection      from "@/components/SkillsSection";
import ExperienceSection  from "@/components/ExperienceSection";
import ProjectsSection    from "@/components/ProjectsSection";
import CertificateSection from "@/components/CertificateSection";
import ContactSection     from "@/components/ContactSection";
import Footer             from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificateSection />
      <ContactSection />
      <Footer />
    </main>
  );
}