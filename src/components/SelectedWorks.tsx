import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  ZoomIn,
  Film,
  LayoutGrid,
  Layers,
  Image as ImageIcon,
  Hexagon,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterProjects } from '../utils/media';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface SelectedWorksProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

function getCategoryIcon(category: ProjectCategory) {
  switch (category) {
    case 'ALL':
      return LayoutGrid;
    case 'VIDEO EDITS':
      return Film;
    case 'MOTION GRAPHICS':
      return Layers;
    case 'POSTERS & BANNERS':
      return ImageIcon;
    case 'LOGOS & BRANDING':
      return Hexagon;
  }
}

function ProjectCard({
  project,
  index,
  gridSpanClass,
  onSelect,
}: {
  project: PortfolioProject;
  index: number;
  gridSpanClass: string;
  onSelect: (project: PortfolioProject) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const isVertical = project.aspect === '9:16';
  const isPoster = project.aspect === '4:5';
  const isVideo = project.mediaType === 'video';
  const isContain = project.imageFit === 'contain';
  const isPaperBg = project.imageBg === 'paper';

  const frameBgClass =
    project.imageBg === 'paper'
      ? 'bg-[#F4F1EA]'
      : project.imageBg === 'charcoal'
        ? 'bg-[#191412]'
        : 'bg-[#151515]';

  const frameAspectClass = isPoster
    ? 'aspect-[4/5]'
    : isVertical
      ? 'aspect-[9/16] max-h-[680px]'
      : 'aspect-[16/9]';

  const imgTransformClass = isContain
    ? 'object-contain p-2 sm:p-3 group-hover:scale-[1.03]'
    : project.trimShadow
      ? isVertical
        ? 'object-cover object-[50%_34%] origin-[50%_34%] scale-[1.15] group-hover:scale-[1.18]'
        : 'object-cover object-[50%_34%] origin-[50%_34%] scale-[1.095] group-hover:scale-[1.125]'
      : 'object-cover group-hover:scale-[1.03]';

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.08,
        ease: EDITORIAL_EASE,
      }}
      className={gridSpanClass}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor={isVideo ? 'play' : 'view'}
        aria-label={`Open ${project.title} — ${project.category}, ${
          isVideo ? `duration ${project.duration}` : project.duration
        }`}
        className="group block w-full overflow-hidden rounded-2xl border border-[#8C857B]/20 bg-[#1A1A1A]/95 text-left transition-colors duration-200 hover:border-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D95D24]"
      >
        {/* Media Frame */}
        <div className={`relative w-full overflow-hidden ${frameBgClass} ${frameAspectClass}`}>
          {!imageError ? (
            <img
              src={project.thumbnail}
              alt={`${project.title} ${isVideo ? 'film still' : 'visual design artwork'}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${imgTransformClass}`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A1A1A] via-[#151515] to-[#231215] p-6 text-center">
              <Film className="h-7 w-7 text-[#8C857B]" />
              <span className="font-serif text-xl text-[#F4F1EA]">{project.title}</span>
            </div>
          )}

          {/* Subtle Cinema / Print Scrim (kept ultra-light on warm-paper logos) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              isPaperBg
                ? 'bg-gradient-to-t from-[#121212]/12 via-transparent to-[#121212]/8 opacity-60 group-hover:opacity-20'
                : 'bg-gradient-to-t from-[#121212]/70 via-transparent to-[#121212]/20 opacity-75 group-hover:opacity-45'
            }`}
          />

          {/* Top Frame Metadata (index + runtime or print spec) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F4F1EA]/95">
            <span className="rounded-full bg-[#121212]/70 px-2.5 py-1 backdrop-blur-md">
              {project.index}
            </span>
            <span className="rounded-full bg-[#121212]/70 px-2.5 py-1 tabular-nums backdrop-blur-md">
              {project.duration}
            </span>
          </div>

          {/* Hover Frosted-Glass Action Pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-[#F4F1EA]/30 bg-[#121212]/70 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F1EA] opacity-0 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
              {isVideo ? (
                <>
                  <Play className="h-3 w-3 fill-[#D95D24] text-[#D95D24]" />
                  <span>PLAY PREVIEW</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5 text-[#D95D24]" />
                  <span>ZOOM &amp; INSPECT</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Editorial Card Metadata Footer */}
        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl sm:text-[28px] font-normal leading-tight text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#D95D24]">
              {project.title}
            </h3>
            <span className="font-mono text-[11px] text-[#8C857B] tabular-nums shrink-0">
              {project.year}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C857B]">
            <span className="text-[#F4F1EA]/80">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.tools.join(' / ')}</span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function SelectedWorks({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: SelectedWorksProps) {
  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  const getGridSpan = (project: PortfolioProject, idx: number, total: number): string => {
    const isTall = project.aspect === '9:16' || project.aspect === '4:5';
    if (total === 1) {
      return isTall ? 'lg:col-span-5' : 'lg:col-span-8';
    }
    if (total === 2 && visibleProjects.every((p) => p.aspect === '9:16' || p.aspect === '4:5')) {
      return 'lg:col-span-5';
    }
    if (activeCategory === 'ALL') {
      const pattern = [
        'lg:col-span-7',
        'lg:col-span-5 lg:mt-12',
        'lg:col-span-6',
        'lg:col-span-6 lg:mt-10',
        'lg:col-span-5',
        'lg:col-span-7 lg:mt-12',
      ];
      return pattern[idx % pattern.length];
    }
    return isTall ? 'lg:col-span-5' : 'lg:col-span-7';
  };

  const TACTILE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23g)' opacity='1'/%3E%3C/svg%3E")`;

  return (
    /* Glassmorphic Scroll Transition Sheet gliding up over the moody mountains into deep grainy Obsidian */
    <div className="relative z-20 -mt-12 sm:-mt-16 rounded-t-[28px] sm:rounded-t-[40px] border-t border-[#F4F1EA]/18 bg-[#121212] overflow-hidden">
      {/* Frosted Glassmorphic Transition Veil at the top seam over the mountains */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#1E1A18]/72 via-[#121212]/88 to-[#121212] backdrop-blur-xl"
      />

      {/* Crisp 1px Specular Glass Highlight along top seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D95D24]/70 to-transparent"
      />

      {/* Clearly Visible, Tactile GPU-Tiled SVG Film-Grain Noise Texture behind Selected Works */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.085]"
        style={{
          backgroundImage: TACTILE_GRAIN_URI,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      <section
        id="work"
        aria-labelledby="selected-works-heading"
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-32 lg:px-16"
      >
        {/* Subtle Glass Handle Indicator */}
        <div aria-hidden="true" className="mx-auto mb-10 h-1 w-12 rounded-full bg-[#8C857B]/35" />

        {/* Section Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C857B]">
              Index 01 — Film, Motion &amp; Visual Design
            </p>
            <h2
              id="selected-works-heading"
              className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-[#F4F1EA]"
            >
              Selected Works
            </h2>
          </div>

          {/* Rounded-Full Filter Pills with Minimalist Lucide Icons */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = filterProjects(PROJECTS, category).length;
              const Icon = getCategoryIcon(category);

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category)}
                  data-cursor="view"
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D24] ${
                    isActive
                      ? 'border-[#D95D24] bg-[#8B0018]/30 text-[#F4F1EA]'
                      : 'border-[#8C857B]/25 bg-[#1A1A1A]/60 text-[#8C857B] hover:border-[#F4F1EA]/40 hover:text-[#F4F1EA]'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? 'text-[#D95D24]' : 'text-[#8C857B]'
                    }`}
                  />
                  <span>{category}</span>{' '}
                  <span className="text-[10px] opacity-65 tabular-nums">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Editorial Grid */}
        <div
          data-testid="projects-grid"
          className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              gridSpanClass={getGridSpan(project, idx, visibleProjects.length)}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
