import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Clapperboard,
  Palette,
  Cpu,
  Compass,
} from 'lucide-react';
import { OTHER_WORLDS, SITE_META, type WorldItem } from '../data/portfolioData';
import { formatTimecode, isExternalUrl } from '../utils/media';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface NavbarProps {
  activeWorld: WorldItem;
  onSelectWorld: (world: WorldItem) => void;
}

export function getWorldIcon(id: WorldItem['id']) {
  switch (id) {
    case 'cinema':
      return Clapperboard;
    case 'art':
      return Palette;
    case 'ai-ml':
      return Cpu;
    case 'curiosity':
      return Compass;
  }
}

export function Navbar({ activeWorld, onSelectWorld }: NavbarProps) {
  const [frames, setFrames] = useState(24 * 84 + 8);
  const [worldsOpen, setWorldsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFrames((prev) => prev + 2);
    }, 84);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setWorldsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setWorldsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const timecode = formatTimecode(frames, 24);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#8C857B]/20 bg-[#121212]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          {/* Left: Brand Wordmark + Subtle Monospace Studio Badge */}
          <a
            href="#top"
            data-cursor="view"
            className="group flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0"
          >
            <span className="font-serif text-lg sm:text-xl xl:text-2xl font-medium tracking-[0.06em] text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#D95D24] whitespace-nowrap">
              {SITE_META.brandName}
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[#8C857B]/25 bg-[#1A1A1A]/80 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.15em] text-[#8C857B] transition-colors group-hover:border-[#D95D24]/50 group-hover:text-[#F4F1EA]/85 whitespace-nowrap">
              {SITE_META.brandBadge}
            </span>
          </a>

          {/* Center: Live Ticking Timecode (visible on tablet md..lg and wide desktop xl+) */}
          <div
            aria-label="Live studio timecode"
            className="hidden md:flex lg:hidden xl:flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/85 tabular-nums whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#C4162E] animate-rec-pulse"
            />
            <span className="text-[#8C857B]">REC</span>
            <span aria-hidden="true" className="text-[#8C857B]/50">•</span>
            <span>{timecode}</span>
          </div>

          {/* Right: Desktop Navigation + Other Worlds Dropdown (lg and up so tablet never overflows) */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6 shrink-0">
            <nav aria-label="Primary navigation" className="flex items-center gap-5 xl:gap-6">
              {[
                { label: 'Work', href: '#work' },
                { label: 'Craft', href: '#craft' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-cursor="view"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#F4F1EA]/80 transition-colors duration-200 hover:text-[#D95D24] whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <span aria-hidden="true" className="h-3.5 w-px bg-[#8C857B]/25" />

            {/* Other Worlds Dropdown Trigger */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={worldsOpen}
                aria-haspopup="menu"
                onClick={() => setWorldsOpen((prev) => !prev)}
                data-cursor="view"
                className="flex items-center gap-1.5 rounded-full border border-[#8C857B]/25 bg-[#1A1A1A]/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F1EA]/80 transition-colors duration-200 hover:border-[#D95D24] hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
              >
                <span>Other Worlds</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    worldsOpen ? 'rotate-180 text-[#D95D24]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {worldsOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Portfolio worlds"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="absolute right-0 mt-3 w-72 rounded-2xl border border-[#8C857B]/25 bg-[#1A1A1A]/95 p-2 backdrop-blur-xl"
                  >
                    <div className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                      Switch Discipline
                    </div>
                    {OTHER_WORLDS.map((world) => {
                      const isSelected = activeWorld.id === world.id;
                      const WorldIcon = getWorldIcon(world.id);
                      const isExternal = isExternalUrl(world.href);
                      const itemClasses = `group flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#8B0018]/25 text-[#F4F1EA]'
                          : 'text-[#F4F1EA]/80 hover:bg-[#F4F1EA]/5 hover:text-[#F4F1EA]'
                      }`;
                      const innerContent = (
                        <>
                          <div className="flex items-start gap-2.5">
                            <WorldIcon
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isSelected
                                  ? 'text-[#D95D24]'
                                  : 'text-[#8C857B] group-hover:text-[#D95D24]'
                              }`}
                            />
                            <div>
                              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]">
                                <span>{world.label}</span>
                                {isSelected && (
                                  <span className="text-[10px] text-[#D95D24]">ACTIVE</span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[11px] leading-snug text-[#8C857B]">
                                {world.tagline}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C857B] transition-colors group-hover:text-[#D95D24]" />
                        </>
                      );

                      if (isExternal) {
                        return (
                          <a
                            key={world.id}
                            href={world.href}
                            target="_blank"
                            rel="noreferrer"
                            role="menuitem"
                            onClick={() => setWorldsOpen(false)}
                            className={itemClasses}
                          >
                            {innerContent}
                          </a>
                        );
                      }

                      return (
                        <button
                          key={world.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onSelectWorld(world);
                            setWorldsOpen(false);
                          }}
                          className={itemClasses}
                        >
                          {innerContent}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile & Tablet Menu Trigger (rounded-full) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C857B]/30 text-[#F4F1EA] transition-colors hover:border-[#D95D24] hover:text-[#D95D24] lg:hidden shrink-0"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Editorial Mobile & Tablet Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#121212] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#8C857B]/20 pb-5">
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-[0.06em] text-[#F4F1EA]">
                  {SITE_META.brandName}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#8C857B]">
                  {SITE_META.brandBadge}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C857B]/30 text-[#F4F1EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="my-auto flex flex-col gap-6 py-8">
              {[
                { num: '01', label: 'Selected Works', href: '#work' },
                { num: '02', label: 'The Craft', href: '#craft' },
                { num: '03', label: 'Contact & Booking', href: '#contact' },
              ].map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: EDITORIAL_EASE }}
                  className="group flex items-baseline gap-4 border-b border-[#8C857B]/15 pb-4"
                >
                  <span className="font-mono text-xs text-[#8C857B]">{item.num}</span>
                  <span className="font-serif text-4xl font-light text-[#F4F1EA] transition-colors group-hover:text-[#D95D24]">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#8C857B]/20 pt-5">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                Other Worlds
              </div>
              <div className="grid grid-cols-2 gap-2">
                {OTHER_WORLDS.map((world) => {
                  const isSelected = activeWorld.id === world.id;
                  const WorldIcon = getWorldIcon(world.id);
                  const pillClasses = `inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? 'border-[#D95D24] bg-[#8B0018]/25 text-[#F4F1EA]'
                      : 'border-[#8C857B]/25 text-[#8C857B] hover:border-[#F4F1EA]/40 hover:text-[#F4F1EA]'
                  }`;

                  if (isExternalUrl(world.href)) {
                    return (
                      <a
                        key={world.id}
                        href={world.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className={pillClasses}
                      >
                        <WorldIcon className="h-3.5 w-3.5" />
                        <span>{world.label}</span>
                      </a>
                    );
                  }

                  return (
                    <button
                      key={world.id}
                      type="button"
                      onClick={() => {
                        onSelectWorld(world);
                        setMobileMenuOpen(false);
                      }}
                      className={pillClasses}
                    >
                      <WorldIcon className="h-3.5 w-3.5" />
                      <span>{world.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#8C857B] tabular-nums">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4162E] animate-rec-pulse" />
                  REC • {timecode}
                </span>
                <span>24 FPS</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
