import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  SlidersHorizontal,
  FileText,
  Film,
  MoveHorizontal,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ExternalLink,
} from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import {
  clampComparisonPercent,
  formatTimecode,
  parseVideoSource,
} from '../utils/media';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

type ModalTab = 'breakdown' | 'grade';

interface CinemaModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

const ZOOM_LEVELS = [1, 1.65, 2.3] as const;

export function CinemaModal({ project, onClose }: CinemaModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('breakdown');
  const [isPlayingPreview, setIsPlayingPreview] = useState(true);
  const [previewFrame, setPreviewFrame] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);

  // Interactive Click-to-Zoom state for high-res Poster / Banner / Logo cards
  const [zoomIndex, setZoomIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!project) return;
    setActiveTab('breakdown');
    setIsPlayingPreview(true);
    setPreviewFrame(0);
    setSplitPercent(50);
    setZoomIndex(0);
    setZoomOrigin({ x: 50, y: 50 });
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const isDesign = project?.mediaType === 'design';
  const parsedSource = parseVideoSource(project?.videoUrl);
  const totalPreviewFrames = (project?.durationSeconds ?? 60) * 24;

  useEffect(() => {
    if (
      !project ||
      isDesign ||
      parsedSource.type !== 'preview' ||
      !isPlayingPreview ||
      activeTab !== 'breakdown'
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setPreviewFrame((prev) => (prev + 2) % Math.max(24, totalPreviewFrames));
    }, 84);
    return () => window.clearInterval(timer);
  }, [project, isDesign, parsedSource.type, isPlayingPreview, activeTab, totalPreviewFrames]);

  const progressRatio =
    totalPreviewFrames > 0 ? Math.min(1, previewFrame / totalPreviewFrames) : 0;

  const zoomScale = ZOOM_LEVELS[zoomIndex];

  const handleDesignMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (zoomScale <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const cycleZoom = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
    setZoomIndex((prev) => (prev + 1) % ZOOM_LEVELS.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinema-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/92 p-3 sm:p-6 lg:p-10 backdrop-blur-lg overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#8C857B]/30 bg-[#121212]"
          >
            {/* Top Modal Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8C857B]/20 bg-[#1A1A1A] px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                  <span>{project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#D95D24]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.duration}</span>
                </div>
                <h2
                  id="cinema-modal-title"
                  className="mt-1 truncate font-serif text-2xl sm:text-3xl font-normal text-[#F4F1EA]"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {!isDesign ? (
                  <div
                    role="tablist"
                    aria-label="Project inspection mode"
                    className="flex items-center rounded-full border border-[#8C857B]/25 bg-[#121212] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'breakdown'}
                      onClick={() => setActiveTab('breakdown')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 ${
                        activeTab === 'breakdown'
                          ? 'bg-[#8B0018] text-[#F4F1EA]'
                          : 'text-[#8C857B] hover:text-[#F4F1EA]'
                      }`}
                    >
                      <FileText className="h-3 w-3" />
                      <span>Project Breakdown</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'grade'}
                      onClick={() => setActiveTab('grade')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 ${
                        activeTab === 'grade'
                          ? 'bg-[#8B0018] text-[#F4F1EA]'
                          : 'text-[#8C857B] hover:text-[#F4F1EA]'
                      }`}
                    >
                      <SlidersHorizontal className="h-3 w-3" />
                      <span>Before / After</span>
                    </button>
                  </div>
                ) : (
                  /* High-Res Design Lightbox Zoom Controls */
                  <div className="flex items-center gap-1.5 rounded-full border border-[#8C857B]/25 bg-[#121212] p-1">
                    <button
                      type="button"
                      aria-label="Zoom out artwork"
                      onClick={() => setZoomIndex((prev) => Math.max(0, prev - 1))}
                      disabled={zoomIndex === 0}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#F4F1EA]/80 transition-colors hover:bg-[#1A1A1A] hover:text-[#D95D24] disabled:opacity-35"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 font-mono text-[10px] tracking-[0.14em] text-[#F4F1EA] tabular-nums">
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      type="button"
                      aria-label="Zoom in artwork"
                      onClick={() =>
                        setZoomIndex((prev) => Math.min(ZOOM_LEVELS.length - 1, prev + 1))
                      }
                      disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#F4F1EA]/80 transition-colors hover:bg-[#1A1A1A] hover:text-[#D95D24] disabled:opacity-35"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    {zoomIndex > 0 && (
                      <button
                        type="button"
                        aria-label="Reset zoom"
                        onClick={() => {
                          setZoomIndex(0);
                          setZoomOrigin({ x: 50, y: 50 });
                        }}
                        className="rounded-full bg-[#8B0018] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F4F1EA]"
                      >
                        Fit
                      </button>
                    )}
                  </div>
                )}

                {/* High-Contrast Rounded Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C857B]/30 text-[#F4F1EA] transition-colors hover:border-[#D95D24] hover:text-[#D95D24]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* Left / Main Viewport */}
              <div className="flex flex-col border-b border-[#8C857B]/20 bg-[#141414] lg:col-span-8 lg:border-r lg:border-b-0">
                {isDesign ? (
                  /* High-Res Click-to-Zoom Artwork Lightbox */
                  <div className="flex flex-1 flex-col">
                    <div
                      onClick={cycleZoom}
                      onMouseMove={handleDesignMouseMove}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${project.title} artwork at ${Math.round(
                        zoomScale * 100
                      )}% zoom. Click to cycle zoom level.`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setZoomIndex((prev) => (prev + 1) % ZOOM_LEVELS.length);
                        }
                      }}
                      className={`relative flex min-h-[340px] max-h-[540px] w-full shrink-0 items-center justify-center overflow-hidden ${
                        project.imageBg === 'paper'
                          ? 'bg-[#F4F1EA]'
                          : project.imageBg === 'charcoal'
                            ? 'bg-[#191412]'
                            : 'bg-[#0B0B0B]'
                      } ${zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                    >
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} high-resolution artwork`}
                        referrerPolicy="no-referrer"
                        className="max-h-[540px] w-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          transform: `scale(${zoomScale})`,
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }}
                      />

                      <div className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/20 bg-[#121212]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1EA]/85 backdrop-blur-md">
                        <Maximize2 className="h-3 w-3 text-[#D95D24]" />
                        <span>
                          {zoomScale > 1
                            ? `Pan to Inspect · ${Math.round(zoomScale * 100)}%`
                            : 'Click Artwork to Zoom'}
                        </span>
                      </div>
                    </div>

                    {/* Design Specs & Color Palette Strip */}
                    <div className="flex flex-1 flex-col justify-between border-t border-[#8C857B]/20 bg-[#141414] p-5 sm:p-6">
                      <p className="text-sm leading-relaxed text-[#F4F1EA]/85">
                        {project.logline}
                      </p>

                      {project.designMeta && (
                        <div className="mt-5 border-t border-[#8C857B]/15 pt-4">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C857B]">
                            Color Palette
                          </div>
                          <div className="mt-2.5 flex flex-wrap items-center gap-3">
                            {project.designMeta.palette.map((swatch) => (
                              <div
                                key={swatch.hex}
                                className="inline-flex items-center gap-2 rounded-full border border-[#8C857B]/25 bg-[#1A1A1A] py-1 pr-3 pl-1.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-4 w-4 rounded-full border border-[#F4F1EA]/20"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                                <span className="font-mono text-[10px] text-[#F4F1EA]/85">
                                  {swatch.name}
                                </span>
                                <span className="font-mono text-[10px] text-[#8C857B]">
                                  {swatch.hex}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : activeTab === 'breakdown' ? (
                  <div className="flex flex-1 flex-col">
                    <div
                      className={`relative flex w-full shrink-0 items-center justify-center overflow-hidden bg-[#0A0A0A] ${
                        parsedSource.type === 'instagram'
                          ? 'min-h-[380px] sm:min-h-[450px] py-3 px-3'
                          : 'aspect-video'
                      }`}
                    >
                      {parsedSource.type === 'instagram' ? (
                        <iframe
                          src={parsedSource.embedUrl}
                          title={`${project.title} Instagram Reel player`}
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                          className={`h-[380px] sm:h-[450px] w-full border-0 rounded-lg bg-black ${
                            project.aspect === '9:16' ? 'max-w-[360px]' : 'max-w-[540px]'
                          }`}
                        />
                      ) : parsedSource.type === 'youtube' || parsedSource.type === 'vimeo' ? (
                        <iframe
                          src={parsedSource.embedUrl}
                          title={`${project.title} video player`}
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : parsedSource.type === 'mp4' ? (
                        <video
                          src={parsedSource.src}
                          poster={project.thumbnail}
                          controls
                          autoPlay
                          playsInline
                          className="h-full w-full object-contain bg-black"
                        />
                      ) : (
                        <div className="relative h-full w-full overflow-hidden">
                          <img
                            src={project.thumbnail}
                            alt={`${project.title} cinema frame`}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full transition-transform duration-700 ease-out ${
                              project.trimShadow
                                ? 'object-cover object-[50%_34%] origin-[50%_34%]'
                                : 'object-cover'
                            }`}
                            style={{
                              transform: isPlayingPreview
                                ? `scale(${(project.trimShadow ? 1.1 : 1.02) + progressRatio * 0.04})`
                                : project.trimShadow
                                  ? 'scale(1.095)'
                                  : 'scale(1.0)',
                            }}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                          <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F4F1EA]/80">
                            <span className="flex items-center gap-2">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isPlayingPreview ? 'bg-[#D95D24] animate-rec-pulse' : 'bg-[#8C857B]'
                                }`}
                              />
                              <span>{isPlayingPreview ? 'PREVIEW PLAYING' : 'PAUSED'}</span>
                            </span>
                            <span className="tabular-nums">
                              {formatTimecode(previewFrame, 24)} / {project.duration}:00
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setIsPlayingPreview((prev) => !prev)}
                            aria-label={isPlayingPreview ? 'Pause preview' : 'Play preview'}
                            className="absolute inset-0 flex items-center justify-center group"
                          >
                            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4F1EA]/30 bg-[#121212]/65 text-[#F4F1EA] backdrop-blur-md transition-colors duration-200 group-hover:border-[#D95D24] group-hover:bg-[#8B0018]/80">
                              {isPlayingPreview ? (
                                <Pause className="h-5 w-5" />
                              ) : (
                                <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                              )}
                            </span>
                          </button>

                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 to-transparent px-5 pt-6 pb-4">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setIsPlayingPreview((prev) => !prev)}
                                aria-label={isPlayingPreview ? 'Pause timeline' : 'Play timeline'}
                                className="text-[#F4F1EA] transition-colors hover:text-[#D95D24]"
                              >
                                {isPlayingPreview ? (
                                  <Pause className="h-4 w-4" />
                                ) : (
                                  <Play className="h-4 w-4 fill-current" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => setPreviewFrame(0)}
                                aria-label="Restart preview from beginning"
                                className="text-[#8C857B] transition-colors hover:text-[#F4F1EA]"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                              </button>

                              <input
                                type="range"
                                aria-label="Preview timeline scrubber"
                                min={0}
                                max={Math.max(24, totalPreviewFrames)}
                                value={previewFrame}
                                onChange={(e) => setPreviewFrame(Number(e.target.value))}
                                className="h-1 flex-1 accent-[#D95D24] cursor-pointer"
                              />

                              <span className="font-mono text-[10px] tracking-[0.16em] text-[#8C857B] tabular-nums">
                                {project.breakdown.specs.aspectRatio}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between border-t border-[#8C857B]/20 bg-[#141414] p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <p className="max-w-xl text-sm leading-relaxed text-[#F4F1EA]/85">
                          {project.logline}
                        </p>
                        {parsedSource.type === 'instagram' && project.videoUrl && (
                          <a
                            href={project.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#8C857B]/35 bg-[#1A1A1A] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:border-[#D95D24] hover:text-[#D95D24] whitespace-nowrap shrink-0"
                          >
                            <span>Open on Instagram</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#8C857B]/15 pt-4 sm:grid-cols-4">
                        {[
                          { label: 'Aspect', value: project.breakdown.specs.aspectRatio },
                          { label: 'Frame Rate', value: project.breakdown.specs.frameRate },
                          { label: 'Edit Cadence', value: project.breakdown.specs.cutCount },
                          { label: 'Master', value: project.breakdown.specs.codec },
                        ].map((spec) => (
                          <div key={spec.label}>
                            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C857B]">
                              {spec.label}
                            </div>
                            <div className="mt-1 font-mono text-xs text-[#F4F1EA] tabular-nums">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col">
                    <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black select-none">
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} final graded master`}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${
                          project.trimShadow
                            ? project.aspect === '9:16'
                              ? 'object-contain scale-[1.14]'
                              : 'object-cover object-[50%_34%] origin-[50%_34%] scale-[1.095]'
                            : 'object-cover'
                        }`}
                        style={{ filter: project.beforeAfter.gradedFilterCss }}
                      />

                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                      >
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} ungraded log plate`}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full ${
                            project.trimShadow
                              ? project.aspect === '9:16'
                                ? 'object-contain scale-[1.14]'
                                : 'object-cover object-[50%_34%] origin-[50%_34%] scale-[1.095]'
                              : 'object-cover'
                          }`}
                          style={{ filter: project.beforeAfter.rawFilterCss }}
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#D95D24]"
                        style={{ left: `${splitPercent}%` }}
                      >
                        <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D95D24] bg-[#121212]/90 text-[#F4F1EA]">
                          <MoveHorizontal className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#8C857B]/35 bg-[#121212]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-sm">
                        BEFORE · {project.beforeAfter.rawLabel}
                      </div>
                      <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#D95D24]/60 bg-[#121212]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-sm">
                        AFTER · {project.beforeAfter.gradedLabel}
                      </div>

                      <input
                        type="range"
                        aria-label="Before and after color grade comparison"
                        min={0}
                        max={100}
                        value={splitPercent}
                        onChange={(e) =>
                          setSplitPercent(clampComparisonPercent(Number(e.target.value)))
                        }
                        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between border-t border-[#8C857B]/20 bg-[#141414] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C857B]">
                          Split Wipe · <span className="text-[#F4F1EA] tabular-nums">{splitPercent}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {[
                            { label: 'Raw Log', value: 92 },
                            { label: '50 / 50 Split', value: 50 },
                            { label: 'Final Grade', value: 8 },
                          ].map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setSplitPercent(preset.value)}
                              className="rounded-full border border-[#8C857B]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F1EA]/85 transition-colors hover:border-[#D95D24] hover:text-[#D95D24]"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/80">
                        {project.beforeAfter.pipelineSummary}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar: Editorial / Design Breakdown */}
              <div className="flex flex-col justify-between gap-6 bg-[#161616] p-5 sm:p-7 lg:col-span-4">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                      Role
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#F4F1EA]">
                      {project.breakdown.role}
                    </p>
                  </div>

                  <div className="border-t border-[#8C857B]/15 pt-5">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                      Software &amp; Craft Tools
                    </h3>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#F4F1EA]/85">
                      {project.breakdown.software.join(' · ')}
                    </p>
                  </div>

                  {isDesign && project.designMeta ? (
                    <>
                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D95D24]">
                          Composition &amp; Direction
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-[#F4F1EA]/80">
                          {project.breakdown.pacingNotes}
                        </p>
                      </div>

                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                          Typography &amp; Print Specs
                        </h3>
                        <p className="mt-2 font-mono text-xs leading-relaxed text-[#F4F1EA]/80">
                          {project.designMeta.typography}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] text-[#8C857B]">
                          {project.designMeta.resolution}
                        </p>
                      </div>

                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                          Deliverables
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-[#F4F1EA]/75">
                          {project.designMeta.deliverables}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D95D24]">
                          Pacing &amp; Editorial Notes
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-[#F4F1EA]/80">
                          {project.breakdown.pacingNotes}
                        </p>
                      </div>

                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                          Sound Architecture
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-[#F4F1EA]/75">
                          {project.breakdown.soundNotes}
                        </p>
                      </div>

                      <div className="border-t border-[#8C857B]/15 pt-5">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C857B]">
                          Color Finish
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.7] text-[#F4F1EA]/75">
                          {project.breakdown.colorNotes}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {!isDesign && parsedSource.type === 'preview' && (
                  <div className="flex items-start gap-2.5 border-t border-[#8C857B]/20 pt-4 text-[11px] leading-relaxed text-[#8C857B]">
                    <Film className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D95D24]" />
                    <span>
                      Drop any YouTube, Vimeo, or direct MP4 URL into{' '}
                      <code className="font-mono text-[#F4F1EA]/80">videoUrl</code> inside{' '}
                      <code className="font-mono text-[#F4F1EA]/80">portfolioData.ts</code> to play
                      the full master stream here.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
