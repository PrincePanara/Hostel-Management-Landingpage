import React from 'react';
import { motion } from 'framer-motion';
import { features } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

function CardArt({ tone }: {tone: 'primary' | 'accent' | 'plain';}) {
  const stroke = tone === 'plain' ? '#E2E0D5' : tone === 'accent' ? '#ECB37E' : '#BB5E3A';
  return (
    <svg viewBox="0 0 200 80" className="pointer-events-none absolute -bottom-2 right-0 h-24 w-2/3 opacity-60" aria-hidden="true">
      <circle cx="160" cy="60" r="44" fill="none" stroke={stroke} strokeWidth="1" opacity="0.5" />
      <circle cx="160" cy="60" r="28" fill="none" stroke={stroke} strokeWidth="1" opacity="0.7" />
      <rect x="96" y="34" width="34" height="34" rx="10" fill="none" stroke={stroke} strokeWidth="1" opacity="0.6" />
      <path d="M8 68 L44 68 L44 44 L72 44" fill="none" stroke={stroke} strokeWidth="1" opacity="0.5" />
    </svg>);

}

export function BentoFeatures() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Platform"
        title={
        <>
            Sixteen modules that behave
            <br className="hidden sm:block" /> like <span className="italic text-primary">one product</span>
          </>
        }
        description="No bolt-ons, no separate logins. Every part of hostel operations shares the same record, the same permissions and the same beautifully quiet interface." />
      

      <div className="mt-14 grid grid-cols-1 gap-3.5 md:grid-cols-6 md:auto-rows-[176px]">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          const tone = feature.tone ?? 'plain';
          return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className={`group relative flex flex-col overflow-hidden rounded-card border p-5 shadow-soft transition-colors duration-300 hover:shadow-lift ${
              feature.span} ${

              tone === 'primary' ?
              'border-primary/25 bg-primary/[0.06]' :
              tone === 'accent' ?
              'border-accent/40 bg-accent-soft/30' :
              'border-line bg-surface hover:border-primary/25'}`
              }>
              
              <CardArt tone={tone} />
              <span
                className={`relative grid h-10 w-10 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${
                tone === 'primary' ? 'bg-primary text-canvas shadow-glow' : 'bg-canvas text-primary border border-line'}`
                }>
                
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-4 text-[15px] font-semibold tracking-tight text-ink">{feature.title}</h3>
              <p className="relative mt-1.5 max-w-[34ch] text-[13.5px] leading-relaxed text-muted">{feature.description}</p>
            </motion.article>);

        })}
      </div>
    </Section>);

}