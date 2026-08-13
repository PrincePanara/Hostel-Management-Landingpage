import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PhoneCallIcon } from 'lucide-react';
import { Section } from './ui/Section';

export function FinalCTA() {
  return (
    <Section id="cta">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[36px] border border-line bg-ink px-7 py-16 text-center sm:px-14 sm:py-24">
        
        <div className="blob pointer-events-none absolute -left-16 -top-16 h-[320px] w-[320px] bg-primary" aria-hidden="true" />
        <div className="blob pointer-events-none absolute -bottom-20 -right-10 h-[340px] w-[340px] bg-accent/70" aria-hidden="true" />
        <svg viewBox="0 0 800 200" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-20" aria-hidden="true">
          <path d="M0 180 L80 180 L80 120 L140 120 L140 180 L220 180 L220 90 L300 90 L300 180 L380 180 L380 130 L460 130 L460 180 L540 180 L540 70 L640 70 L640 180 L800 180" fill="none" stroke="#ECB37E" strokeWidth="1.4" />
          <path d="M100 120 L100 100 M260 90 L260 62 M590 70 L590 44" stroke="#ECB37E" strokeWidth="1.4" />
        </svg>

        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-display text-[2.6rem] leading-[1.02] tracking-tight text-canvas sm:text-[4rem]">
            Give your hostel the
            <br />
            <span className="italic text-accent">calm it deserves.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-canvas/65 sm:text-lg">
            Import your students, rooms and ledgers this week. Run your next allocation with AI on Monday.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#top"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[14.5px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-canvas sm:w-auto">
              
              Start 14-day free trial
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#faq"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-canvas/20 px-7 py-4 text-[14.5px] font-semibold text-canvas transition-colors hover:bg-canvas/10 sm:w-auto">
              
              <PhoneCallIcon className="h-4 w-4" />
              Contact sales
            </a>
          </div>
          <p className="mt-6 text-[13px] text-canvas/45">No card required · Free migration · Cancel any time</p>
        </div>
      </motion.div>
    </Section>);

}