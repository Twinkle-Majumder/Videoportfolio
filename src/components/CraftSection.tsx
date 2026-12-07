import { motion } from 'motion/react';
import { CRAFT_PILLARS, SOFTWARE_AND_GEAR } from '../data/portfolioData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function CraftSection() {
  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-16"
    >
      {/* Editorial Section Intro */}
      <div className="grid grid-cols-1 gap-6 border-t border-[#8C857B]/25 pt-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C857B]">
            Index 02 — Capabilities &amp; Discipline
          </p>
          <h2
            id="craft-heading"
            className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-[#F4F1EA]"
          >
            The Craft
          </h2>
        </div>
        <p className="text-sm sm:text-[15px] leading-[1.7] text-[#F4F1EA]/70 lg:col-span-5">
          Built in the edit suite, finished in the color room. Every frame is treated as an
          editorial decision rather than an automated preset.
        </p>
      </div>

      {/* 3-Column Editorial Pillars with Thin Warm Ash Top Borders (Zero SaaS Boxes) */}
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-14">
        {CRAFT_PILLARS.map((pillar, index) => (
          <motion.div
            key={pillar.number}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="border-t border-[#8C857B]/40 pt-7"
          >
            <div className="font-mono text-xs tracking-[0.2em] text-[#D95D24]">
              {pillar.number} /
            </div>
            <h3 className="mt-4 font-serif text-2xl sm:text-[28px] font-normal leading-snug text-[#F4F1EA]">
              {pillar.title}
            </h3>
            <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] text-[#8C857B]">
              {pillar.subtitle}
            </p>
            <p className="mt-5 text-sm leading-[1.75] text-[#F4F1EA]/75">
              {pillar.description}
            </p>
            <ul className="mt-6 space-y-2 border-t border-[#8C857B]/15 pt-4 font-mono text-[11px] tracking-[0.12em] text-[#8C857B]">
              {pillar.deliverables.map((item) => (
                <li key={item} className="text-[#F4F1EA]/80">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Minimal Horizontal Marquee Strip of Software & Cinema Gear */}
      <div className="mt-20 border-y border-[#8C857B]/20 py-5">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C857B]">
          <span>Suite &amp; Camera Package</span>
          <span>Post-Production / Acquisition</span>
        </div>

        <div className="marquee-container relative overflow-hidden">
          <div className="animate-editorial-marquee flex w-max items-center gap-10">
            {[...SOFTWARE_AND_GEAR, ...SOFTWARE_AND_GEAR].map((tool, i) => (
              <div
                key={`${tool}-${i}`}
                className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-[#F4F1EA]/75"
              >
                <span>{tool}</span>
                <span aria-hidden="true" className="text-[#8B0018]">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
