import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Copy, Check, Mail } from 'lucide-react';
import {
  OTHER_WORLDS,
  SITE_META,
  SOCIAL_LINKS,
  type SocialLink,
  type WorldItem,
} from '../data/portfolioData';
import { getWorldIcon } from './Navbar';
import { isExternalUrl } from '../utils/media';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface ContactFooterProps {
  activeWorld: WorldItem;
  onSelectWorld: (world: WorldItem) => void;
}

function SocialMonochromeIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.65 8.65 22 11.3 22 14.75V21h-4v-5.5c0-1.3-.02-3-1.82-3-1.82 0-2.1 1.42-2.1 2.9V21h-4V9Z" />
        </svg>
      );
  }
}

export function ContactFooter({ activeWorld, onSelectWorld }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SITE_META.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = SITE_META.email;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
    } catch {
      // Visual confirmation fallback for sandboxed iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <footer id="contact" className="relative w-full bg-[#121212] pt-12">
      {/* High-Contrast Warm Paper Editorial CTA Section */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="rounded-2xl bg-[#F4F1EA] px-6 py-16 text-[#121212] sm:px-12 sm:py-20 lg:px-16 lg:py-24"
        >
          <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B0018]">
                Direct Inquiries · {SITE_META.availability}
              </p>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[0.96] tracking-[-0.025em] text-[#121212]">
                HAVE A STORY THAT NEEDS{' '}
                <span className="italic text-[#8B0018]">RHYTHM?</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm sm:text-[15px] leading-[1.7] text-[#121212]/75">
                Available for video edits, motion graphics, exhibition posters, campaign banners,
                and brand identity design. Send a treatment, rough cut, or creative brief.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="view"
                className="inline-flex items-center gap-3 rounded-full bg-[#8B0018] px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F1EA] transition-colors duration-200 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212] whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL ADDRESS'}</span>
              </button>

              <a
                href={`mailto:${SITE_META.email}`}
                data-cursor="view"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#121212]/25 px-6 py-3.5 font-mono text-xs tracking-[0.08em] text-[#121212] transition-colors duration-200 hover:border-[#8B0018] hover:text-[#8B0018] whitespace-nowrap shrink-0"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{SITE_META.email}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Obsidian Meta Bar: Minimalist Social Icon Buttons + Rounded-Full Other Worlds Pills */}
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-16">
        <div className="flex flex-col justify-between gap-10 border-t border-[#8C857B]/20 pt-10 lg:flex-row lg:items-end">
          {/* Minimalist Rounded-Full Social Icon Buttons with Tooltips */}
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C857B]">
              Elsewhere
            </div>
            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  data-cursor="view"
                  className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-[#8C857B]/30 bg-[#1A1A1A]/75 text-[#F4F1EA]/80 transition-all duration-200 hover:border-[#D95D24] hover:text-[#D95D24] hover:shadow-[0_0_16px_rgba(217,93,36,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D24]"
                >
                  <SocialMonochromeIcon id={social.id} />

                  {/* Subtle Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 rounded-full border border-[#8C857B]/30 bg-[#1A1A1A]/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#F4F1EA] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 whitespace-nowrap"
                  >
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Rounded-Full "OTHER WORLDS" Pills with Minimalist Icons */}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C857B]">
              Other Worlds
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {OTHER_WORLDS.map((world) => {
                const isSelected = activeWorld.id === world.id;
                const WorldIcon = getWorldIcon(world.id);
                const pillClasses = `inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-[#D95D24] bg-[#8B0018]/25 text-[#F4F1EA]'
                    : 'border-[#8C857B]/25 bg-[#1A1A1A]/50 text-[#8C857B] hover:border-[#D95D24]/70 hover:text-[#F4F1EA]'
                }`;
                const innerContent = (
                  <>
                    <WorldIcon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[#D95D24]' : 'text-[#8C857B]'
                      }`}
                    />
                    <span>{world.label}</span>
                  </>
                );

                if (isExternalUrl(world.href)) {
                  return (
                    <a
                      key={world.id}
                      href={world.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="view"
                      className={pillClasses}
                    >
                      {innerContent}
                    </a>
                  );
                }

                return (
                  <button
                    key={world.id}
                    type="button"
                    onClick={() => onSelectWorld(world)}
                    data-cursor="view"
                    className={pillClasses}
                  >
                    {innerContent}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#8C857B]/15 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#8C857B]">
          <span>{SITE_META.copyright}</span>
          <span>{SITE_META.location}</span>
        </div>
      </div>

      {/* Crisp Fixed Rounded-Full "COPIED" Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-full border border-[#D95D24] bg-[#1A1A1A]/95 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5 text-[#D95D24]" />
            <span>COPIED · {SITE_META.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
