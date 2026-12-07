import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ArrowDown } from 'lucide-react';
import { SITE_META, type ProjectCategory } from '../data/portfolioData';
import { InteractiveGlassStack } from './InteractiveGlassStack';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
  onOpenShowreel: () => void;
  onSelectCategoryFromHero: (category: Exclude<ProjectCategory, 'ALL'>) => void;
}

export function HeroSection({
  onOpenShowreel,
  onSelectCategoryFromHero,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-composited mountain parallax on scroll
  const mountainY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const mountainScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="Creative visual design and motion hero"
      className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#121212] pb-20 sm:pb-28"
    >
      {/* Parallax Moody Dark Mountain Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: mountainY, scale: mountainScale }}
          className="h-full w-full will-change-transform"
        >
          {SITE_META.hero.ambientVideoUrl ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={SITE_META.hero.mountainBackdrop}
              className="h-full w-full object-cover opacity-55"
            >
              <source src={SITE_META.hero.ambientVideoUrl} type="video/mp4" />
            </video>
          ) : (
            <img
              src={SITE_META.hero.mountainBackdrop}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-60"
            />
          )}
        </motion.div>

        {/* Moody Crimson & Obsidian Atmospheric Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(64% 58% at 72% 36%, rgba(139, 0, 24, 0.28) 0%, rgba(217, 93, 36, 0.1) 36%, rgba(18, 18, 18, 0.78) 76%, rgba(18, 18, 18, 0.94) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-[#121212]/72" />
      </div>

      {/* Main Split Editorial Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 pt-14 pb-10 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:pt-16"
      >
        {/* Left Column: Editorial Headline, Bio & Rounded Pill CTAs */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="mb-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F4F1EA]/70"
          >
            {SITE_META.discipline}
          </motion.p>

          <h1 className="font-serif font-light tracking-[-0.025em] text-[#F4F1EA] leading-[0.94] text-[clamp(2.8rem,6.8vw,6.25rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="block"
              >
                {SITE_META.hero.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
                className="block italic text-[#F4F1EA]"
              >
                {SITE_META.hero.headlineLine2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-xl text-sm sm:text-[15px] leading-[1.75] text-[#F4F1EA]/78"
          >
            {SITE_META.bio}
          </motion.p>

          {/* Sleek Rounded-Full Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onOpenShowreel}
              data-cursor="play"
              className="group inline-flex items-center gap-3 rounded-full bg-[#8B0018] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F1EA] transition-colors duration-200 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D95D24] whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{SITE_META.hero.ctaLabel}</span>
            </button>

            <a
              href="#work"
              data-cursor="view"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F4F1EA]/25 bg-[#121212]/45 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F1EA]/90 backdrop-blur-md transition-colors duration-200 hover:border-[#D95D24] hover:text-[#D95D24] whitespace-nowrap shrink-0"
            >
              <span>{SITE_META.hero.secondaryCtaLabel}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Layered Glassmorphic Stack */}
        <div className="lg:col-span-5">
          <InteractiveGlassStack
            scrollYProgress={scrollYProgress}
            onSelectCategory={onSelectCategoryFromHero}
          />
        </div>
      </motion.div>

      {/* Bottom Atmospheric Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EDITORIAL_EASE }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-4 sm:px-8 lg:px-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-5 font-mono text-[11px] tracking-[0.16em] text-[#8C857B]">
          <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
            <span className="text-[#F4F1EA]/85">{SITE_META.location}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>{SITE_META.availability}</span>
          </div>

          <a
            href="#work"
            data-cursor="view"
            className="inline-flex items-center gap-2 uppercase text-[#F4F1EA]/75 transition-colors hover:text-[#D95D24] whitespace-nowrap shrink-0"
          >
            <span>Scroll to Selected Works</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
