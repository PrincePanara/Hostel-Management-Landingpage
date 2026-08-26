import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, MinusIcon, ArrowUpRightIcon } from 'lucide-react';
import { workflowSteps, beforeAfter } from '../data/site';
import { Section, SectionHeading, Reveal } from './ui/Section';

export function Workflow() {
  return (
    <Section id="workflow" className="bg-surface">
      <SectionHeading
        eyebrow="How it works"
        title={
        <>
            Five steps from application
            <br className="hidden sm:block" /> to <span className="italic text-primary">a fully run building</span>
          </>
        }
        description="The whole resident lifecycle is one continuous flow. Nothing is re-keyed, nothing gets lost between departments." />
      

      <div className="mt-14 grid gap-3.5 md:grid-cols-5">
        {workflowSteps.map((step, i) =>
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group relative rounded-card border border-line bg-canvas p-5 transition-all hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift">
          
            <div className="flex items-center justify-between">
              <span className="font-display text-[26px] leading-none text-primary">{String(i + 1).padStart(2, '0')}</span>
              {i < workflowSteps.length - 1 &&
            <ArrowRightIcon className="hidden h-4 w-4 text-line transition-colors group-hover:text-primary md:block" />
            }
            </div>
            <h3 className="mt-5 text-[15px] font-semibold tracking-tight text-ink">{step.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.text}</p>
          </motion.div>
        )}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 overflow-hidden rounded-xl2 border border-line bg-canvas shadow-soft">
          <div className="grid grid-cols-[1.2fr_1fr_1fr] items-center gap-3 border-b border-line px-5 py-4 sm:px-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">Before vs after</p>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">Spreadsheets</p>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-primary">With Iceland</p>
          </div>
          {beforeAfter.map((row, i) =>
          <motion.div
            key={row.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="grid grid-cols-[1.2fr_1fr_1fr] items-center gap-3 border-b border-line px-5 py-4 transition-colors last:border-b-0 hover:bg-accent-soft/25 sm:px-8">
            
              <p className="text-[13.5px] font-medium text-ink">{row.label}</p>
              <p className="inline-flex items-center gap-1.5 text-[13.5px] text-muted">
                <MinusIcon className="h-3.5 w-3.5" />
                {row.before}
              </p>
              <p className="inline-flex items-center gap-1.5 font-display text-xl text-primary">
                <ArrowUpRightIcon className="h-4 w-4" />
                {row.after}
              </p>
            </motion.div>
          )}
        </div>
      </Reveal>
    </Section>);

}