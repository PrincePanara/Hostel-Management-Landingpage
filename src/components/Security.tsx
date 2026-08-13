import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, AwardIcon } from 'lucide-react';
import { certifications, systemStatus, integrations } from '../data/site';
import { Section, SectionHeading, Reveal } from './ui/Section';

const awards = ['Best PropTech 2026', 'G2 Momentum Leader', 'Campus Choice Award', 'Deloitte Fast 50'];

export function Security() {
  return (
    <Section id="security" className="bg-surface">
      <SectionHeading
        eyebrow="Trust"
        title={
        <>
            Student data deserves
            <br className="hidden sm:block" /> <span className="italic text-primary">bank-grade care</span>
          </>
        }
        description="Compliance certifications, regional data residency and a public status page — because you are accountable for thousands of young people's records." />
      

      <div className="mt-14 grid gap-3.5 lg:grid-cols-3">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-2">
          {certifications.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex items-start gap-4 rounded-card border border-line bg-canvas p-5 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
                
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-accent-soft/60 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight text-ink">{cert.name}</h3>
                  <p className="mt-0.5 text-[13px] text-muted">{cert.meta}</p>
                </div>
              </motion.div>);

          })}
        </div>

        <Reveal delay={0.1}>
          <div className="h-full rounded-card border border-line bg-canvas p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold tracking-tight text-ink">Live system status</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> All systems normal
              </span>
            </div>
            <ul className="mt-4 space-y-3">
              {systemStatus.map((s) =>
              <li key={s.name} className="flex items-center justify-between text-[13px]">
                  <span className="inline-flex items-center gap-2 text-ink">
                    <CheckCircle2Icon className="h-4 w-4 text-primary" />
                    {s.name}
                  </span>
                  <span className="text-muted">{s.uptime}</span>
                </li>
              )}
            </ul>
            <div className="mt-5 flex gap-[3px]">
              {Array.from({ length: 40 }).map((_, i) =>
              <span
                key={i}
                className={`h-7 flex-1 rounded-[2px] ${i === 27 ? 'bg-accent' : 'bg-primary/70'}`}
                title={i === 27 ? 'Degraded · 6 min' : 'Operational'} />

              )}
            </div>
            <p className="mt-2 text-[11.5px] text-muted">Last 40 days · 1 minor incident</p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="mt-6 overflow-hidden rounded-xl2 border border-line bg-canvas">
          <div className="flex flex-col gap-4 border-b border-line px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-[240px] text-sm leading-relaxed text-muted">Connects to the tools your campus already runs on</p>
            <div className="flex flex-wrap gap-2">
              {integrations.map((name) =>
              <span
                key={name}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-muted transition-colors hover:border-primary/40 hover:text-primary">
                
                  {name}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-6 py-5 sm:px-8">
            {awards.map((a) =>
            <span key={a} className="inline-flex items-center gap-2 text-[13px] text-muted">
                <AwardIcon className="h-4 w-4 text-accent" />
                {a}
              </span>
            )}
          </div>
        </div>
      </Reveal>
    </Section>);

}