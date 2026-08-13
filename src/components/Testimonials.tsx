import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StarIcon, PlayIcon, QuoteIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { testimonials } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const move = (dir: number) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <Section id="stories">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Success stories"
          title={
          <>
              Operators who stopped
              <br className="hidden sm:block" /> <span className="italic text-primary">firefighting</span>
            </>
          } />
        
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous story"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-primary/40 hover:text-primary">
            
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next story"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-primary/40 hover:text-primary">
            
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={active.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid overflow-hidden rounded-xl2 border border-line bg-surface shadow-lift lg:grid-cols-[0.9fr_1.4fr]">
            
            <div className="relative min-h-[300px] bg-accent-soft/40">
              <img src={active.photo} alt={active.name} className="h-full w-full object-cover" />
              <button
                type="button"
                className="glass absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5">
                
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary">
                  <PlayIcon className="h-3 w-3 fill-canvas text-canvas" />
                </span>
                Watch video review
              </button>
            </div>

            <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
              <div>
                <QuoteIcon className="h-8 w-8 fill-accent-soft text-accent" />
                <blockquote className="mt-5 font-display text-[26px] leading-[1.25] tracking-tight text-ink sm:text-[32px]">
                  “{active.quote}”
                </blockquote>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-6">
                <figcaption>
                  <div className="flex" aria-label={`${active.rating} out of 5`}>
                    {Array.from({ length: active.rating }).map((_, i) =>
                    <StarIcon key={i} className="h-4 w-4 fill-accent text-accent" />
                    )}
                  </div>
                  <p className="mt-3 text-[15px] font-semibold text-ink">{active.name}</p>
                  <p className="text-[13px] text-muted">{active.role}</p>
                  <p className="text-[13px] text-muted">{active.company}</p>
                </figcaption>
                <div className="rounded-card border border-primary/25 bg-primary/[0.06] px-5 py-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Result</p>
                  <p className="font-display text-2xl text-primary">{active.stat}</p>
                </div>
              </div>
            </div>
          </motion.figure>
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {testimonials.map((t, i) =>
          <button
            key={t.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show story from ${t.name}`}
            aria-current={i === index}
            className={`flex items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 text-[13px] transition-all ${
            i === index ? 'border-primary/40 bg-primary/[0.06] text-ink' : 'border-line bg-surface text-muted hover:border-primary/30'}`
            }>
            
              <img src={t.photo} alt="" className="h-8 w-8 rounded-full object-cover" />
              {t.name}
            </button>
          )}
        </div>
      </div>
    </Section>);

}