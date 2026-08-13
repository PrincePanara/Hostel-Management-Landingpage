import React from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, ArrowUpRightIcon, SendIcon } from 'lucide-react';
import { aiFeatures } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

export function AIFeatures() {
  return (
    <Section id="landingpage" className="relative overflow-hidden bg-ink text-canvas">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
          'linear-gradient(to right, #FCFBF7 1px, transparent 1px), linear-gradient(to bottom, #FCFBF7 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 40%, #000 20%, transparent 75%)'
        }}
        aria-hidden="true" />
      
      <div className="blob pointer-events-none absolute -right-20 top-0 h-[380px] w-[380px] bg-primary" aria-hidden="true" />

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-5 text-center">
          
          <span className="inline-flex items-center gap-2 rounded-full border border-canvas/15 bg-canvas/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            <SparklesIcon className="h-3 w-3" /> Intelligence
          </span>
          <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-[3.4rem]">
            An operations brain that has read
            <br className="hidden sm:block" /> <span className="italic text-accent">every record you own</span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-canvas/65 sm:text-lg">
            Havyn's models are trained on anonymised hostel operations, not the open internet. They suggest, you decide —
            every recommendation shows its reasoning and the data behind it.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-card border border-canvas/12 bg-canvas/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-accent/40">
                
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-ink transition-transform duration-300 group-hover:-rotate-6">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-canvas/35 transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <h3 className="mt-5 text-[16px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-canvas/60">{item.description}</p>
                <p className="mt-5 inline-flex rounded-full bg-primary/25 px-3 py-1 text-[11.5px] font-semibold text-accent">
                  {item.metric}
                </p>
              </motion.article>);

          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 max-w-2xl rounded-xl2 border border-canvas/12 bg-canvas/[0.05] p-5 backdrop-blur-sm">
          
          <div className="space-y-3">
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-[13.5px] text-ink">
              Which block is losing us the most money this term?
            </p>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-canvas/10 px-4 py-3 text-[13.5px] leading-relaxed text-canvas/85">
              Block D. Occupancy is 61% while electricity per occupied bed is 38% above average — mostly the two unused
              common rooms. Consolidating D into C would recover about <span className="text-accent">$4,100 / month</span>.
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-full border border-canvas/12 bg-ink/40 px-4 py-2.5">
            <SparklesIcon className="h-4 w-4 text-accent" />
            <span className="flex-1 text-[13px] text-canvas/40">Ask about occupancy, fees, complaints…</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink">
              <SendIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>
      </div>
    </Section>);

}