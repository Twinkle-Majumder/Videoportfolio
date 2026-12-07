import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { X } from 'lucide-react';
import {
  OTHER_WORLDS,
  SITE_META,
  type PortfolioProject,
  type ProjectCategory,
  type WorldItem,
} from './data/portfolioData';
import { FilmGrainOverlay } from './components/FilmGrainOverlay';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { EditorialCursor } from './components/EditorialCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { CraftSection } from './components/CraftSection';
import { ContactFooter } from './components/ContactFooter';
import { CinemaModal } from './components/CinemaModal';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');
  const [activeWorld, setActiveWorld] = useState<WorldItem>(OTHER_WORLDS[0]);
  const [worldNotice, setWorldNotice] = useState<WorldItem | null>(null);

  const handleSelectWorld = (world: WorldItem) => {
    setActiveWorld(world);
    if (world.id === 'cinema') {
      setWorldNotice(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setWorldNotice(world);
    }
  };

  const handleSelectCategoryFromHero = (category: Exclude<ProjectCategory, 'ALL'>) => {
    setActiveCategory(category);
    const worksSection = document.getElementById('work');
    worksSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#121212] text-[#F4F1EA]">
        {/* Global Atmosphere & Micro-Interaction Chrome */}
        <ScrollProgressBar />
        <FilmGrainOverlay />
        <EditorialCursor />

        {/* Sticky Minimal Header */}
        <Navbar activeWorld={activeWorld} onSelectWorld={handleSelectWorld} />

        {/* Subtle World Context Banner when inspecting a sibling portfolio world */}
        <AnimatePresence>
          {worldNotice && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="border-b border-[#D95D24]/40 bg-[#1A1A1A]/95 px-5 py-3 backdrop-blur-md sm:px-8 lg:px-16"
            >
              <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.14em]">
                <div className="flex flex-wrap items-center gap-2.5 text-[#F4F1EA]">
                  <span className="uppercase text-[#D95D24]">
                    World Selected · {worldNotice.label}
                  </span>
                  <span aria-hidden="true" className="text-[#8C857B]">
                    /
                  </span>
                  <span className="text-[#F4F1EA]/80">{worldNotice.tagline}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectWorld(OTHER_WORLDS[0])}
                    className="rounded-full border border-[#D95D24]/60 px-3.5 py-1 uppercase text-[#D95D24] transition-colors hover:bg-[#D95D24] hover:text-[#121212]"
                  >
                    Return to Cinema
                  </button>
                  <button
                    type="button"
                    aria-label="Dismiss world notice"
                    onClick={() => setWorldNotice(null)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#8C857B]/30 text-[#8C857B] hover:border-[#F4F1EA]/50 hover:text-[#F4F1EA]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Editorial Flow */}
        <main>
          <HeroSection
            onOpenShowreel={() => setSelectedProject(SITE_META.showreel)}
            onSelectCategoryFromHero={handleSelectCategoryFromHero}
          />
          <SelectedWorks
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProject={setSelectedProject}
          />
          <CraftSection />
        </main>

        {/* Contact & Booking Footer */}
        <ContactFooter activeWorld={activeWorld} onSelectWorld={handleSelectWorld} />

        {/* Cinema Video Lightbox & High-Res Click-to-Zoom Design Modal */}
        <CinemaModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
