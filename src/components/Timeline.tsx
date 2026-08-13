import React from 'react';
import { motion } from 'framer-motion';
import { timeline } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

export function Timeline() {
  return (
    <Section id="timeline">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          align="left"
          eyebrow="Our story"
          title={
          <>
              Built inside a hostel,
              <br className="hidden sm:block" /> <span className="italic text-primary">not a boardroom</span>
            </>
          }
          description="Seven years of shipping alongside wardens, owners and student welfare teams — every feature exists because somebody needed it at 11pm on a Sunday."
          className="lg:sticky lg:top-28 lg:self-start" />
        

        <ol className="relative border-l border-line pl-8">
          {timeline.map((item, i) =>
          <motion.li
            key={item.year}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group relative pb-9 last:pb-0">
            
              <span className="absolute -left-[41px] top-1 grid h-[26px] w-[26px] place-items-center rounded-full border border-line bg-canvas transition-colors group-hover:border-primary">
                <span className="h-2 w-2 rounded-full bg-primary transition-transform group-hover:scale-125" />
              </span>
              <p className="font-display text-2xl leading-none text-primary">{item.year}</p>
              <h3 className="mt-2 text-[16px] font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-muted">{item.text}</p>
            </motion.li>
          )}
        </ol>
      </div>
    </Section>);

}