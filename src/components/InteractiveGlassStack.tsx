import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import { Film, Layers, Image as ImageIcon, Hexagon, ArrowUpRight } from 'lucide-react';
import { HERO_GLASS_LAYERS, type HeroGlassLayer, type ProjectCategory } from '../data/portfolioData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface InteractiveGlassStackProps {
  scrollYProgress: MotionValue<number>;
  onSelectCategory: (category: Exclude<ProjectCategory, 'ALL'>) => void;
}

function getLayerIcon(category: Exclude<ProjectCategory, 'ALL'>) {
  switch (category) {
    case 'MOTION GRAPHICS':
      return Layers;
    case 'VIDEO EDITS':
      return Film;
    case 'POSTERS & BANNERS':
      return ImageIcon;
    case 'LOGOS & BRANDING':
      return Hexagon;
  }
}

function GlassPlane({
  layer,
  index,
  isActive,
  scrollYProgress,
  onHover,
  onSelect,
}: {
  layer: HeroGlassLayer;
  index: number;
  isActive: boolean;
  scrollYProgress: MotionValue<number>;
  onHover: (id: string) => void;
  onSelect: (category: Exclude<ProjectCategory, 'ALL'>) => void;
}) {
  const Icon = getLayerIcon(layer.targetCategory);
  const isTangerine = layer.accent === 'tangerine';

  // Scroll-driven dynamic depth expansion & subtle diagonal glide (compositor transform only)
  const scrollYOffset = useTransform(scrollYProgress, [0, 1], [0, (index - 1.5) * 28]);
  const scrollXOffset = useTransform(scrollYProgress, [0, 1], [0, (index - 1.5) * 14]);

  // Base isometric stagger inspired by layered architectural glass planes
  const baseX = (index - 1.5) * 18;
  const baseZ = (3 - index) * 26;

  return (
    <motion.div
      style={{
        x: scrollXOffset,
        y: scrollYOffset,
        transformStyle: 'preserve-3d',
      }}
      className="relative"
    >
      <motion.button
        type="button"
        onMouseEnter={() => onHover(layer.id)}
        onFocus={() => onHover(layer.id)}
        onClick={() => onSelect(layer.targetCategory)}
        data-cursor="view"
        aria-label={`Filter works by ${layer.label}`}
        initial={{ opacity: 0, y: 24 }}
        animate={{
          opacity: 1,
          y: 0,
          x: baseX + (isActive ? -10 : 0),
          z: baseZ + (isActive ? 28 : 0),
          scale: isActive ? 1.025 : 1,
        }}
        transition={{
          opacity: { duration: 0.65, delay: 0.16 + index * 0.08, ease: EDITORIAL_EASE },
          y: { duration: 0.65, delay: 0.16 + index * 0.08, ease: EDITORIAL_EASE },
          x: { duration: 0.35, ease: EDITORIAL_EASE },
          z: { duration: 0.35, ease: EDITORIAL_EASE },
          scale: { duration: 0.3, ease: EDITORIAL_EASE },
        }}
        className={`group relative flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 sm:px-6 sm:py-5 text-left backdrop-blur-xl transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D24] ${
          isActive
            ? isTangerine
              ? 'border-[#D95D24]/80 bg-[#1B1614]/80'
              : 'border-[#8B0018]/90 bg-[#1C1215]/82'
            : 'border-[#F4F1EA]/15 bg-[#161616]/58 hover:border-[#D95D24]/60'
        }`}
        style={{
          boxShadow: isActive
            ? isTangerine
              ? '0 0 0 1px rgba(217, 93, 36, 0.28), inset 0 1px 0 rgba(244, 241, 234, 0.22)'
              : '0 0 0 1px rgba(139, 0, 24, 0.45), inset 0 1px 0 rgba(244, 241, 234, 0.2)'
            : 'inset 0 1px 0 rgba(244, 241, 234, 0.12)',
        }}
      >
        {/* Top-edge glass specular highlight */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-opacity duration-300 ${
            isActive
              ? isTangerine
                ? 'bg-gradient-to-r from-transparent via-[#D95D24] to-transparent opacity-100'
                : 'bg-gradient-to-r from-transparent via-[#C4162E] to-transparent opacity-100'
              : 'bg-gradient-to-r from-transparent via-[#F4F1EA]/25 to-transparent opacity-60'
          }`}
        />

        <div className="flex items-center gap-4 min-w-0">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-250 ${
              isActive
                ? isTangerine
                  ? 'border-[#D95D24]/70 bg-[#D95D24]/15 text-[#D95D24]'
                  : 'border-[#8B0018] bg-[#8B0018]/30 text-[#F4F1EA]'
                : 'border-[#8C857B]/30 bg-[#121212]/60 text-[#8C857B] group-hover:text-[#F4F1EA]'
            }`}
          >
            <Icon className="h-4 w-4" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#D95D24] tabular-nums">
                {layer.index}
              </span>
              <span className="font-serif text-xl sm:text-[22px] font-normal leading-tight text-[#F4F1EA] truncate">
                {layer.label}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] sm:text-[11px] tracking-[0.08em] text-[#8C857B] truncate">
              {layer.detail}
            </p>
          </div>
        </div>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
            isActive
              ? 'border-[#D95D24]/60 text-[#D95D24]'
              : 'border-[#8C857B]/20 text-[#8C857B] group-hover:border-[#F4F1EA]/40 group-hover:text-[#F4F1EA]'
          }`}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </motion.button>
    </motion.div>
  );
}

export function InteractiveGlassStack({
  scrollYProgress,
  onSelectCategory,
}: InteractiveGlassStackProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(HERO_GLASS_LAYERS[0].id);
  const [tilt, setTilt] = useState({ rotateX: 12, rotateY: -14 });
  const [isDragging, setIsDragging] = useState(false);

  // Scroll-linked subtle 3D rotation & vertical elevation
  const scrollRotateX = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const scrollRotateY = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const scrollShiftY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const updateTiltFromPointer = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const normY = (clientY - rect.top) / rect.height - 0.5; // -0.5..0.5
    setTilt({
      rotateX: 12 - normY * 22,
      rotateY: -14 + normX * 26,
    });
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    updateTiltFromPointer(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    setTilt({ rotateX: 12, rotateY: -14 });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerDown={(e) => {
        setIsDragging(true);
        updateTiltFromPointer(e.clientX, e.clientY);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D creative disciplines stack"
      className="relative flex w-full flex-col items-center justify-center py-4 lg:py-8 select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle Wireframe Architectural Guide Grid Behind 3D Stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
      >
        <div
          className="h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] rounded-3xl border border-[#8C857B]/15"
          style={{
            transform: 'rotateX(58deg) rotateZ(-28deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(140,133,123,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(140,133,123,0.09) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      {/* Subtle Ambient Crimson/Tangerine Backlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 93, 36, 0.34) 0%, rgba(139, 0, 24, 0.28) 52%, transparent 75%)',
        }}
      />

      {/* Scroll-Driven Wrapper */}
      <motion.div
        style={{
          y: scrollShiftY,
          rotateX: scrollRotateX,
          rotateY: scrollRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[440px]"
      >
        {/* Mouse/Drag 3D Tilted Stack */}
        <motion.div
          animate={{
            rotateX: tilt.rotateX,
            rotateY: tilt.rotateY,
          }}
          transition={{
            duration: isDragging ? 0.08 : 0.45,
            ease: EDITORIAL_EASE,
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="flex flex-col gap-3.5 sm:gap-4 px-2 sm:px-4"
        >
          {HERO_GLASS_LAYERS.map((layer, index) => (
            <GlassPlane
              key={layer.id}
              layer={layer}
              index={index}
              isActive={activeId === layer.id}
              scrollYProgress={scrollYProgress}
              onHover={setActiveId}
              onSelect={onSelectCategory}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Subtle Interaction Hint */}
      <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]/85">
        <span>Hover, Drag or Scroll · Select a Layer</span>
      </div>
    </div>
  );
}
