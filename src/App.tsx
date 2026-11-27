import { useState } from 'react';
import { AerospaceProject } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GallerySection } from './components/GallerySection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ExperienceSection } from './components/ExperienceSection';
import { LeadershipSection } from './components/LeadershipSection';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { ResearchInterestsSection } from './components/ResearchInterestsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';

export default function App() {
  const [selectedProject, setSelectedProject] =
    useState<AerospaceProject | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#07111F]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenCV={() => setCvModalOpen(true)} />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <GallerySection />
        <ExperienceSection />
        <LeadershipSection />
        <EducationAchievementsSection />
        <ResearchInterestsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
