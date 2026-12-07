import type { PortfolioProject, ProjectCategory } from '../data/portfolioData';

export type ParsedVideoSource =
  | { type: 'youtube'; embedUrl: string; id: string }
  | { type: 'vimeo'; embedUrl: string; id: string }
  | { type: 'instagram'; embedUrl: string; id: string }
  | { type: 'mp4'; src: string }
  | { type: 'preview' };

/**
 * Parses a video URL from portfolioData.ts into a renderable player source.
 * Supports YouTube (watch, youtu.be, embed, shorts), Vimeo, Instagram Reels/Posts,
 * direct MP4/WebM/MOV, and falls back cleanly to the interactive cinema preview player.
 */
export function parseVideoSource(rawUrl: string | undefined | null): ParsedVideoSource {
  const url = (rawUrl ?? '').trim();
  if (!url) {
    return { type: 'preview' };
  }

  // Direct HTML5 video files
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) {
    return { type: 'mp4', src: url };
  }

  // YouTube formats: youtube.com/watch?v=, youtu.be/, youtube.com/embed/, youtube.com/shorts/
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      type: 'youtube',
      id,
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&color=white`,
    };
  }

  // Vimeo formats: vimeo.com/<id>, player.vimeo.com/video/<id>
  const vimeoMatch = url.match(/(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch?.[1]) {
    const id = vimeoMatch[1];
    return {
      type: 'vimeo',
      id,
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&color=D95D24`,
    };
  }

  // Instagram Reels & Posts: instagram.com/reel/<id>/ or instagram.com/p/<id>/
  const igMatch = url.match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i);
  if (igMatch?.[1]) {
    const id = igMatch[1];
    return {
      type: 'instagram',
      id,
      embedUrl: `https://www.instagram.com/reel/${id}/embed/`,
    };
  }

  return { type: 'preview' };
}

/**
 * Formats a total frame count into SMPTE-style HH:MM:SS:FF timecode (default 24fps).
 */
export function formatTimecode(totalFrames: number, fps = 24): string {
  const safeFps = Math.max(1, Math.floor(fps));
  const safeFrames = Math.max(0, Math.floor(totalFrames));

  const frames = safeFrames % safeFps;
  const totalSeconds = Math.floor(safeFrames / safeFps);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60) % 24;

  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

/**
 * Filters projects by selected editorial category.
 */
export function filterProjects(
  projects: readonly PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'ALL') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Clamps a Before / After split-screen slider percentage safely within [5, 95] or [0, 100].
 */
export function clampComparisonPercent(value: number, min = 0, max = 100): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(max, Math.max(min, Math.round(value)));
}

/**
 * Returns true when an href is a valid http:// or https:// external URL.
 */
export function isExternalUrl(href: string | undefined | null): boolean {
  const value = (href ?? '').trim();
  return /^https?:\/\/.+/i.test(value);
}
