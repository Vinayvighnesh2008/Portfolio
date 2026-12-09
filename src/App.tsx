import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AmbientBackground } from './components/AmbientBackground';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollCompanionDock } from './components/ScrollCompanionDock';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceProvider } from './context/ExperienceContext';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ExperienceProvider>
        <div className="relative min-h-screen bg-[#030611] text-slate-100">
          <Preloader />
          <AmbientBackground />
          <CustomCursor />
          <Navbar />

          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <AchievementsSection />
            <EducationSection />
            <ContactSection />
          </main>

          <ScrollCompanionDock />
          <Footer />
        </div>
      </ExperienceProvider>
    </MotionConfig>
  );
}

export default App;
