import React from 'react';
import { motion } from 'framer-motion';
import { facilities } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

export function Facilities() {
  return (
    <Section id="facilities" className="bg-surface">
      <SectionHeading
        align="left"
        eyebrow="Facilities"
        title={
        <>
            Amenities, tracked as carefully
            <br className="hidden sm:block" /> as <span className="italic text-primary">the beds themselves</span>
          </>
        }
        description="Every facility carries its own usage data, maintenance schedule and student feedback loop — so nothing quietly degrades between inspections." />
      

      <div className="mt-14 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {facilities.map((facility, i) => {
          const Icon = facility.icon;
          return (
            <motion.div
              key={facility.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.36), ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-card border border-line bg-canvas p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift">
              
              <div
                className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-accent-soft/50 transition-transform duration-500 group-hover:scale-125"
                aria-hidden="true" />
              
              <span className="relative grid h-11 w-11 place-items-center rounded-[14px] border border-line bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-canvas">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-8 text-[14.5px] font-semibold tracking-tight text-ink">{facility.name}</h3>
              <p className="relative mt-1 text-[12.5px] text-muted">{facility.meta}</p>
            </motion.div>);

        })}
      </div>
    </Section>);

}