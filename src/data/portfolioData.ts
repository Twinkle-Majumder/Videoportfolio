/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — TWINKLE MAJUMDER // THE CURIODYSSEY
 * ============================================================================
 * Swap in your own showreel URL, project edits, high-res poster/logo artwork,
 * bio text, gear list, and social links in this single file.
 *
 * VIDEO URL SUPPORT (for mediaType: 'video'):
 * Every `videoUrl` field automatically detects and renders:
 *   1. YouTube links:    "https://www.youtube.com/watch?v=..." or "https://youtu.be/..."
 *   2. Vimeo links:      "https://vimeo.com/123456789"
 *   3. Instagram Reels:  "https://www.instagram.com/reel/..."
 *   4. Direct MP4/WebM:  "https://cdn.yoursite.com/reels/showreel-2026.mp4"
 *   5. Empty string "":  Launches the built-in interactive Cinema Storyboard Preview
 *
 * GRAPHIC DESIGN LIGHTBOX (for mediaType: 'design'):
 * Posters, banners, logos, and brand systems automatically open in the
 * high-resolution click-to-zoom Design Lightbox with zoom controls & palette specs.
 * ============================================================================
 */

export type ProjectCategory =
  | 'ALL'
  | 'VIDEO EDITS'
  | 'MOTION GRAPHICS'
  | 'POSTERS & BANNERS'
  | 'LOGOS & BRANDING';

export type ProjectMediaType = 'video' | 'design';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  mediaType: ProjectMediaType;
  aspect: '16:9' | '9:16' | '4:5';
  /** Controls thumbnail framing: 'contain' keeps full posters/logos uncropped */
  imageFit?: 'cover' | 'contain';
  /** Optional seamless canvas tone for 'contain' artwork cards */
  imageBg?: 'paper' | 'obsidian' | 'charcoal';
  /** Trims transparent outer window drop-shadow padding on captured frames */
  trimShadow?: boolean;
  /** Runtime for video pieces (e.g. "04:12") or format spec for design pieces (e.g. "24 × 36 IN") */
  duration: string;
  durationSeconds: number;
  tools: string[];
  thumbnail: string;
  /**
   * Paste a YouTube URL, Vimeo URL, Instagram Reel URL, or direct .mp4/.webm URL for video projects.
   * Leave empty ("") for design projects or to use the interactive cinema preview player.
   */
  videoUrl: string;
  logline: string;
  breakdown: {
    role: string;
    software: string[];
    pacingNotes: string;
    soundNotes: string;
    colorNotes: string;
    specs: {
      aspectRatio: string;
      frameRate: string;
      cutCount: string;
      codec: string;
    };
  };
  beforeAfter: {
    rawLabel: string;
    gradedLabel: string;
    pipelineSummary: string;
    rawFilterCss: string;
    gradedFilterCss: string;
  };
  /** Optional metadata surfaced inside the Click-to-Zoom Design Lightbox */
  designMeta?: {
    format: string;
    resolution: string;
    typography: string;
    deliverables: string;
    palette: { name: string; hex: string }[];
  };
}

export interface HeroGlassLayer {
  id: string;
  index: string;
  label: string;
  detail: string;
  targetCategory: Exclude<ProjectCategory, 'ALL'>;
  accent: 'tangerine' | 'crimson';
}

export interface CraftPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface WorldItem {
  id: 'cinema' | 'art' | 'ai-ml' | 'curiosity';
  label: string;
  tagline: string;
  href: string;
  active?: boolean;
}

export interface SocialLink {
  id: 'youtube' | 'instagram' | 'x' | 'linkedin';
  name: string;
  handle: string;
  href: string;
}

export const SITE_META = {
  brandName: 'TWINKLE MAJUMDER',
  brandBadge: '// THE CURIODYSSEY',
  fullName: 'Twinkle Majumder',
  studioName: 'The Curiodyssey',
  discipline: 'VIDEO EDITING • MOTION GRAPHICS • POSTERS • LOGOS & VISUAL DESIGN',
  location: 'India — Available Worldwide',
  availability: 'BOOKING Q2–Q3 2026',
  email: 'twinklemajumder.official@gmail.com',
  copyright: '© 2026 Twinkle Majumder · The Curiodyssey — All Rights Reserved',
  bio: 'Multidisciplinary visual designer and motion editor shaping rhythmic video cuts, tactile motion graphics, exhibition posters, campaign banners, and unmistakable brand identities under The Curiodyssey.',
  hero: {
    headlineLine1: 'CRAFTING MOTION',
    headlineLine2: '& VISUAL WORLDS.',
    ctaLabel: 'WATCH 2026 SHOWREEL',
    secondaryCtaLabel: 'EXPLORE WORKS',
    /**
     * Optional muted looping background MP4 for the hero.
     * Leave empty to display the moody dark atmospheric mountain photography with scroll parallax.
     */
    ambientVideoUrl: '',
    mountainBackdrop: '/src/assets/images/hero_moody_mountain_1796373452190.jpg',
  },
  showreel: {
    id: 'showreel-2026',
    index: 'REEL 00',
    title: '2026 Motion & Visual Design Showreel',
    client: 'The Curiodyssey — Selected Cuts & Motion',
    year: '2026',
    category: 'VIDEO EDITS' as const,
    mediaType: 'video' as const,
    aspect: '16:9' as const,
    duration: '01:58',
    durationSeconds: 118,
    tools: ['DaVinci Resolve', 'After Effects', 'Fusion', 'Illustrator'],
    thumbnail: '/assets/aistudio/Screen_Shot_2026-12-07_at_10.21.24_55efce10.png',
    trimShadow: true,
    /**
     * Swap in your YouTube, Vimeo, Instagram Reel, or direct MP4 Showreel link here.
     */
    videoUrl:
      'https://www.instagram.com/reel/DgolKGdC1_V/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
    logline:
      'Ninety-eight cuts spanning nocturnal edits, ribbed-glass title graphics, bold key-art campaigns, and kinetic identity reveals.',
    breakdown: {
      role: 'Visual Designer, Motion Editor & Finishing Colorist',
      software: ['DaVinci Resolve Studio', 'After Effects', 'Fusion', 'Photoshop', 'Illustrator'],
      pacingNotes:
        'Structured in three movements: atmospheric mountain stillness (00:00–00:32), percussive match-cut motion graphic bursts (00:32–01:28), and typographic identity lockups.',
      soundNotes:
        'Layered 16mm projector chatter, tactile paper tears, sub-bass risers, and clean Fairlight loudness mastering at -14 LUFS.',
      colorNotes:
        'Unified across ARRI LogC4, Sony S-Log3, and print-inspired editorial graphics using a custom DaVinci Wide Gamut film print curve.',
      specs: {
        aspectRatio: '2.39:1 Scope',
        frameRate: '23.976 fps',
        cutCount: '98 Cuts',
        codec: 'ProRes 422 HQ',
      },
    },
    beforeAfter: {
      rawLabel: 'ARRI LogC4 / Flat Assembly',
      gradedLabel: 'Kodak 2383 Print Master',
      pipelineSummary:
        'Split-tone shadow density rolled into deep obsidian with subtle halation bloom on practical tungsten highlights and controlled crimson saturation.',
      rawFilterCss: 'saturate(0.32) contrast(0.76) brightness(1.08) sepia(0.08)',
      gradedFilterCss: 'saturate(1.08) contrast(1.06) brightness(0.98)',
    },
  } satisfies PortfolioProject,
};

export const HERO_GLASS_LAYERS: HeroGlassLayer[] = [
  {
    id: 'layer-motion',
    index: '01',
    label: 'Motion Graphics',
    detail: 'Kinetic Type · Glass & 3D Title Systems',
    targetCategory: 'MOTION GRAPHICS',
    accent: 'tangerine',
  },
  {
    id: 'layer-video',
    index: '02',
    label: 'Video Editing',
    detail: 'Rhythmic Cuts · Color & Sound Finish',
    targetCategory: 'VIDEO EDITS',
    accent: 'crimson',
  },
  {
    id: 'layer-posters',
    index: '03',
    label: 'Posters & Banners',
    detail: 'Key Art · Editorial Campaign Visuals',
    targetCategory: 'POSTERS & BANNERS',
    accent: 'tangerine',
  },
  {
    id: 'layer-logos',
    index: '04',
    label: 'Logos & Visuals',
    detail: 'Brand Marks · Tactile Identity Suites',
    targetCategory: 'LOGOS & BRANDING',
    accent: 'crimson',
  },
];

export const OTHER_WORLDS: WorldItem[] = [
  {
    id: 'cinema',
    label: 'Cinema',
    tagline: 'Video Editing, Motion Graphics & Visual Direction',
    href: '#top',
    active: true,
  },
  {
    id: 'art',
    label: 'Art',
    tagline: 'Posters, Darkroom Prints & Mixed-Media Studies',
    href: '#world-art',
  },
  {
    id: 'ai-ml',
    label: 'AI-ML',
    tagline: 'Generative Visual Systems & Creative Tooling',
    href: '#world-ai-ml',
  },
  {
    id: 'curiosity',
    label: 'Curiosity',
    tagline: 'Research Notes, Visual Essays & Case Studies',
    href: '#world-curiosity',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'ALL',
  'VIDEO EDITS',
  'MOTION GRAPHICS',
  'POSTERS & BANNERS',
  'LOGOS & BRANDING',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'nocturne-in-shinjuku',
    index: '01',
    title: 'Widescreen Visual Edit — 16:9 Reel',
    client: 'The Curiodyssey · Featured Edit',
    year: '2026',
    category: 'VIDEO EDITS',
    mediaType: 'video',
    aspect: '16:9',
    duration: '16:9 REEL',
    durationSeconds: 90,
    tools: ['DaVinci Resolve', 'After Effects', 'Sound Design'],
    thumbnail: '/assets/aistudio/Screen_Shot_2026-12-07_at_10.21.24_55efce10.png',
    trimShadow: true,
    videoUrl:
      'https://www.instagram.com/reel/DgolKGdC1_V/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
    logline:
      'Widescreen 16:9 narrative edit built around crisp match cuts, atmospheric pacing, and custom sound transitions.',
    breakdown: {
      role: 'Lead Video Editor, Sound Designer & Colorist',
      software: ['DaVinci Resolve Studio', 'After Effects', 'Fairlight'],
      pacingNotes:
        'Structured around rhythmic visual holds and frame-accurate match cuts that sustain widescreen momentum from open to close.',
      soundNotes:
        'Layered spatial foley, crisp transient hits, and controlled sub-bass lifts timed directly to cut points.',
      colorNotes:
        'Balanced obsidian shadow density with warm tungsten highlights and restrained crimson accents.',
      specs: {
        aspectRatio: '16:9 Widescreen',
        frameRate: '24 fps',
        cutCount: 'Instagram Reel',
        codec: 'H.264 / Master',
      },
    },
    beforeAfter: {
      rawLabel: 'Flat Log Assembly',
      gradedLabel: 'Curiodyssey Film Finish',
      pipelineSummary:
        'Anchored deep blacks while protecting warm specular highlights and subtle tonal separation across shadows.',
      rawFilterCss: 'saturate(0.28) contrast(0.74) brightness(1.1) hue-rotate(-6deg)',
      gradedFilterCss: 'saturate(1.12) contrast(1.06) brightness(0.98)',
    },
  },
  {
    id: 'plastic-new-marine-life-poster',
    index: '02',
    title: 'PLASTIC. — The New Marine Life',
    client: 'Curiodyssey Visual Studio · Marine Ecology',
    year: '2026',
    category: 'POSTERS & BANNERS',
    mediaType: 'design',
    aspect: '4:5',
    imageFit: 'contain',
    imageBg: 'charcoal',
    duration: '4:5 POSTER',
    durationSeconds: 0,
    tools: ['Illustrator', 'Photoshop', 'Editorial Design'],
    thumbnail: '/assets/aistudio/canvas_bcef0143.png',
    videoUrl: '',
    logline:
      'Environmental awareness editorial poster illustrating a whale silhouette constructed entirely from marine plastic debris—paired with stark serif headlines and Curiodyssey technical framing.',
    breakdown: {
      role: 'Concept, Illustration & Poster Designer',
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      pacingNotes:
        'Negative-space visual metaphor: everyday single-use containers, bottles, and hazard symbols assemble into a whale silhouette that draws the eye straight down into the bold "PLASTIC." focal headline.',
      soundNotes:
        'Built in a 4:5 vertical campaign format ready for both print exhibition boards and high-impact social awareness feeds.',
      colorNotes:
        'Disciplined Curiodyssey palette pairing deep charcoal obsidian (#191412) with warm paper (#F4F1EA), burnt tangerine (#D95D24), deep crimson (#8B0018), and muted ash.',
      specs: {
        aspectRatio: '4:5 Editorial Poster',
        frameRate: '1080 × 1350 px',
        cutCount: 'Campaign Key Art',
        codec: 'PNG / Print Master',
      },
    },
    beforeAfter: {
      rawLabel: 'Vector Wireframe',
      gradedLabel: 'Final Poster Master',
      pipelineSummary: 'Balanced high-contrast negative space with warm paper and crimson focal weights.',
      rawFilterCss: 'saturate(0.4) contrast(0.85)',
      gradedFilterCss: 'saturate(1.05) contrast(1.04)',
    },
    designMeta: {
      format: 'Editorial Awareness Poster · 01 // Marine Ecology',
      resolution: '1080 × 1350 px · 4:5 Aspect Ratio',
      typography: 'High-Contrast Serif Display · Monospace Studio Chrome · Clean Sans Body',
      deliverables: 'Campaign Poster, Digital Feed Key Art, Awareness Print Master',
      palette: [
        { name: 'Obsidian Ground', hex: '#191412' },
        { name: 'Warm Paper', hex: '#F4F1EA' },
        { name: 'Deep Crimson', hex: '#8B0018' },
        { name: 'Burnt Tangerine', hex: '#D95D24' },
        { name: 'Warm Ash', hex: '#8C857B' },
      ],
    },
  },
  {
    id: 'refraction-study-04',
    index: '03',
    title: 'Motion Graphics Showcase — 16:9',
    client: 'The Curiodyssey · Motion Design',
    year: '2026',
    category: 'MOTION GRAPHICS',
    mediaType: 'video',
    aspect: '16:9',
    duration: '16:9 MOTION',
    durationSeconds: 60,
    tools: ['After Effects', 'Motion Graphics', 'Kinetic Type'],
    thumbnail: '/assets/aistudio/Screen_Shot_2026-12-07_at_10.23.24_134a237a.png',
    trimShadow: true,
    videoUrl:
      'https://www.instagram.com/reel/DgolpObiz2_/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    logline:
      'Dedicated 16:9 motion graphics piece featuring custom kinetic typography, smooth easing curves, and tactile visual composition.',
    breakdown: {
      role: 'Motion Designer & Compositor',
      software: ['Adobe After Effects', 'Illustrator', 'Photoshop'],
      pacingNotes:
        'Custom weighted bezier curves drive every typographic reveal and geometric transition with zero mechanical stiffness.',
      soundNotes:
        'Synchronized subtle clicks, whooshes, and tonal accents to lock motion momentum to audio cues.',
      colorNotes:
        'Crafted with crisp high-contrast editorial luminance and deliberate focal color accents.',
      specs: {
        aspectRatio: '16:9 Widescreen',
        frameRate: '24 / 30 fps',
        cutCount: 'Motion Graphics',
        codec: 'ProRes / H.264',
      },
    },
    beforeAfter: {
      rawLabel: 'Wireframe / Animatic',
      gradedLabel: 'Final Motion Composite',
      pipelineSummary:
        'Combined vector motion layers with subtle grain, optical glow, and refined typographic timing.',
      rawFilterCss: 'saturate(0.35) contrast(0.78) brightness(1.06)',
      gradedFilterCss: 'saturate(1.08) contrast(1.05) brightness(0.99)',
    },
  },
  {
    id: 'the-voyagers-symbol-logo',
    index: '04',
    title: 'The Voyagers Symbol — Logo Mark',
    client: 'The Curiodyssey — Brand Identity',
    year: '2026',
    category: 'LOGOS & BRANDING',
    mediaType: 'design',
    aspect: '16:9',
    imageFit: 'contain',
    imageBg: 'paper',
    duration: 'LOGO MARK',
    durationSeconds: 0,
    tools: ['Illustrator', 'Geometric Grid', 'Brand Identity'],
    thumbnail: '/assets/aistudio/the_voyagers_symbol_paper_1024px_a50e7d35.png',
    videoUrl: '',
    logline:
      'Minimalist geometric brand emblem fusing a razor-sharp four-point compass star, upward negative-space navigation arrow, curved orbital horizon, and a solitary Deep Crimson celestial orb on Warm Paper.',
    breakdown: {
      role: 'Brand Identity & Logo Designer',
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      pacingNotes:
        'Engineered on strict symmetrical curves so the star, negative-space compass needle, and sweeping horizon band intersect with clean optical balance from favicon scale to large-format print.',
      soundNotes:
        'Designed as a versatile primary mark adaptable across Warm Paper print collateral, obsidian dark-mode headers, and animated motion stings.',
      colorNotes:
        'Three-tone editorial restraint: Warm Paper ground (#F4F1EA), deep matte obsidian ink (#121212), and a singular Deep Crimson orbital dot (#8B0018).',
      specs: {
        aspectRatio: '1:1 Master Mark',
        frameRate: '1024 × 1024 / Vector',
        cutCount: 'Primary Symbol',
        codec: 'SVG / PNG / Print',
      },
    },
    beforeAfter: {
      rawLabel: 'Geometric Grid',
      gradedLabel: 'Warm Paper Proof',
      pipelineSummary: 'Precision bezier star intersecting a negative-space horizon arc and crimson focal point.',
      rawFilterCss: 'saturate(0.35) contrast(0.8)',
      gradedFilterCss: 'saturate(1.08) contrast(1.05)',
    },
    designMeta: {
      format: 'Primary Brand Symbol & Geometric Emblem',
      resolution: '1024 × 1024 px Master · Infinite Vector',
      typography: 'Paired with Cormorant Garamond & JetBrains Mono',
      deliverables: 'Warm Paper Mark, Inverted Obsidian Mark, Monochrome Vector SVG, Social Avatar',
      palette: [
        { name: 'Warm Paper', hex: '#F4F1EA' },
        { name: 'Obsidian Ink', hex: '#121212' },
        { name: 'Deep Crimson', hex: '#8B0018' },
      ],
    },
  },
  {
    id: 'kinetics-in-concrete',
    index: '05',
    title: 'Vertical Rhythm Edit — 9:16 Reel',
    client: 'The Curiodyssey · Short-Form Edit',
    year: '2026',
    category: 'VIDEO EDITS',
    mediaType: 'video',
    aspect: '9:16',
    duration: '9:16 REEL',
    durationSeconds: 54,
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    thumbnail: '/assets/aistudio/Screen_Shot_2026-12-07_at_10.22.36_90dacda6.png',
    trimShadow: true,
    videoUrl:
      'https://www.instagram.com/reel/DgoleZXCfo9/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    logline:
      'High-retention 9:16 vertical edit crafted for mobile-first viewing with tight beat-synced pacing, kinetic framing, and punchy sound design.',
    breakdown: {
      role: 'Lead Video Editor & Finishing Artist',
      software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
      pacingNotes:
        'Designed for instant vertical hook retention—fast visual rhythm paired with clean breathing frames so every transition lands.',
      soundNotes:
        'Tightly mixed percussive transitions, risers, and voice/music ducking mastered for mobile speakers.',
      colorNotes:
        'Rich contrast curve tuned for OLED phone displays with sculpted shadow roll-off and warm highlight accents.',
      specs: {
        aspectRatio: '9:16 Vertical Master',
        frameRate: '24 / 60 fps',
        cutCount: 'Instagram Reel',
        codec: 'H.264 / Vertical HD',
      },
    },
    beforeAfter: {
      rawLabel: 'Raw Vertical Log',
      gradedLabel: 'Mobile OLED Master',
      pipelineSummary:
        'Sculpted highlight contrast and warm tonal separation tailored for vertical social viewing.',
      rawFilterCss: 'saturate(0.3) contrast(0.72) brightness(1.12)',
      gradedFilterCss: 'saturate(1.1) contrast(1.08) brightness(0.97)',
    },
  },
  {
    id: 'analog-archive-banners',
    index: '06',
    title: 'Analog Archive — Editorial Banners',
    client: 'Criterion-Inspired Festival Campaign',
    year: '2025',
    category: 'POSTERS & BANNERS',
    mediaType: 'design',
    aspect: '16:9',
    duration: 'BANNER SUITE',
    durationSeconds: 0,
    tools: ['Photoshop', 'Figma', 'Contact Sheet Scans'],
    thumbnail: '/src/assets/images/work_anatomy_silence_1796354679423.jpg',
    videoUrl: '',
    logline:
      'Widescreen hero banners, YouTube channel art, and editorial thumbnail systems built from authentic 35mm contact sheets and darkroom lighting.',
    breakdown: {
      role: 'Graphic Designer & Visual Systems Lead',
      software: ['Adobe Photoshop', 'Figma', 'Lightroom Classic'],
      pacingNotes:
        'Engineered modular widescreen safe zones so typography, logos, and editorial imagery remain razor-sharp across desktop, YouTube TV, and mobile banners.',
      soundNotes:
        'Paired with matching lower-thirds and chapter cards for cohesive cross-channel visual branding.',
      colorNotes:
        'Warm tungsten archival tones balanced against obsidian negative space to guarantee effortless headline legibility.',
      specs: {
        aspectRatio: '16:9 / 21:9 Banners',
        frameRate: '4K Digital Master',
        cutCount: '18 Templates',
        codec: 'PSD / Figma / PNG',
      },
    },
    beforeAfter: {
      rawLabel: 'Raw Contact Sheet Scan',
      gradedLabel: 'Final Banner Art',
      pipelineSummary: 'Balanced tungsten tones and darkroom vignette for headline contrast.',
      rawFilterCss: 'saturate(0.34) contrast(0.75) brightness(1.1)',
      gradedFilterCss: 'saturate(1.1) contrast(1.06) brightness(0.96)',
    },
    designMeta: {
      format: 'Widescreen Banners, Channel Art & Thumbnail System',
      resolution: '3840 × 2160 px · sRGB Web Master',
      typography: 'Cormorant Garamond · JetBrains Mono',
      deliverables: 'YouTube Banners, Key Art Headers, Thumbnail Grid Kit, Lower-Thirds',
      palette: [
        { name: 'Darkroom Obsidian', hex: '#121212' },
        { name: 'Contact Cream', hex: '#F4F1EA' },
        { name: 'Tungsten Amber', hex: '#D95D24' },
        { name: 'Walnut Ash', hex: '#8C857B' },
      ],
    },
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: '01',
    title: 'Video Editing & Narrative Rhythm',
    subtitle: 'Story pacing, match cuts, color & sound',
    description:
      'Every cut earns its breath. From high-retention vertical reels to documentary essays and showreels, I shape narrative tension with precision cuts, layered sound design, and celluloid-inspired color grading.',
    deliverables: ['Offline & Online Editing', 'Rhythmic Match Cuts', 'Color Grading & Sound Mix'],
  },
  {
    number: '02',
    title: 'Motion Graphics & Mixed-Media',
    subtitle: 'Glass refraction, kinetic type & 3D layers',
    description:
      'Digital motion anchored in tactile craft. I combine macro-scanned archival paper, frosted glass lighting, smooth 3D camera choreography, and crisp editorial typography in After Effects and Fusion.',
    deliverables: ['Title Sequences & Stings', 'Kinetic Editorial Type', 'Tactile Mixed-Media FX'],
  },
  {
    number: '03',
    title: 'Posters, Banners & Brand Identity',
    subtitle: 'Key art, logos, and cohesive visual systems',
    description:
      'Still visuals with the same dramatic atmosphere as cinema. I design exhibition posters, campaign banners, minimalist logos, and complete visual worlds built to command attention across print and screens.',
    deliverables: ['Key Art Posters & Banners', 'Logos & Geometric Marks', 'Visual Identity Guidelines'],
  },
];

export const SOFTWARE_AND_GEAR: string[] = [
  'DaVinci Resolve Studio',
  'Adobe After Effects',
  'Blackmagic Fusion',
  'Adobe Premiere Pro',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Figma Visual Systems',
  'Fairlight Audio',
  'Dehancer Film Pro',
  'Tactile Glass & Paper Scans',
  'Editorial Typography',
  'Brand Identity Craft',
];

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'youtube', name: 'YouTube', handle: '@thecuriodyssey', href: 'https://www.youtube.com/@the_curiodyssey' },
  { id: 'instagram', name: 'Instagram', handle: '@thecuriodyssey', href: 'https://www.instagram.com/the_curiodyssey' },
  { id: 'x', name: 'X', handle: '@thecuriodyssey', href: 'https://x.com/the_curiodyssey' },
  { id: 'linkedin', name: 'LinkedIn', handle: 'in/twinklemajumder', href: 'https://linkedin.com/in/twinkle-majumder' },
];
