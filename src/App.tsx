import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchEducationSection } from './components/ResearchEducationSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen warm-dot-canvas text-[#0F172A] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <SkillsSection />
          <RoadmapSection />
          <ProjectsSection />
          <ResearchEducationSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
