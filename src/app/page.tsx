import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CursorSpotlight,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsAndToolsSection } from "@/components/sections/SkillsAndToolsSection";
import { CertificationsAndEducationSection } from "@/components/sections/CertificationsAndEducationSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <ScrollProgressBar />
      <CursorSpotlight />
      <Navbar />
      <main id="main-content" className="relative">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsAndToolsSection />
        <CertificationsAndEducationSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
