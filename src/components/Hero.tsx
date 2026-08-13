import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  PlayIcon,
  StarIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  BedDoubleIcon,
  TrendingUpIcon,
  MouseIcon
} from
  'lucide-react';
import { Sparkline } from './ui/Sparkline';

const HERO_IMAGE = "/e436d89f-7f9f-4bc5-8b1b-688421333eb5.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

function FloatingCard({
  className = '',
  delay = 0,
  children




}: { className?: string; delay?: number; children: React.ReactNode; }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease }}
      className={`glass absolute rounded-card border border-line p-3.5 shadow-lift ${className}`}>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6 + delay * 2, repeat: Infinity, ease: 'easeInOut' }}>

        {children}
      </motion.div>
    </motion.div>);

}

export function Hero() {
  return (
    <section id="top" className="relative w-full overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_75%)]" aria-hidden="true" />
      <div className="blob pointer-events-none absolute -left-24 top-10 h-[380px] w-[380px] bg-accent" aria-hidden="true" />
      <div className="blob pointer-events-none absolute -right-24 top-40 h-[420px] w-[420px] bg-primary/40" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col items-start">
          <motion.a
            href="#stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-4 text-sm text-muted shadow-soft">

            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-canvas">
              <SparklesIcon className="h-3 w-3" /> Welcome
            </span>
            Discover Iceland Hostel Management
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.06, ease }}
            className="mt-7 font-display text-[3.1rem] leading-[0.98] tracking-tight text-ink sm:text-[4.2rem] lg:text-[4.8rem]">

            Every bed, every rupee,
            <br />
            <span className="italic text-primary">beautifully accounted for.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted">

            Havyn is the hostel operating system for modern student housing — allocation, attendance, fees and facilities
            running quietly in one calm, intelligent console.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">

            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-canvas shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-deep">

              Start 14-day free trial
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#analytics"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-primary/40">

              <PlayIcon className="h-4 w-4 fill-primary text-primary" />
              Watch 2-min tour
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">

            <div className="flex items-center gap-2">
              <div className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) =>
                  <StarIcon key={i} className="h-4 w-4 fill-accent text-accent" />
                )}
              </div>
              <span className="text-sm text-muted">
                <span className="font-semibold text-ink">4.9</span> from 620 operators
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <ShieldCheckIcon className="h-4 w-4 text-primary" /> SOC 2 Type II
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              99.99% uptime
            </span>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease }}
            className="relative">

            <div className="absolute inset-6 rounded-full bg-accent-soft/60 blur-3xl" aria-hidden="true" />
            <motion.img
              src={HERO_IMAGE}
              alt="Isometric illustration of a modern student hostel building"
              className="relative w-full rounded-xl2 mix-blend-multiply"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />

          </motion.div>

          <FloatingCard className="-left-4 top-6 w-[172px] sm:-left-10" delay={0.4}>
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted">
              <UsersIcon className="h-3.5 w-3.5 text-primary" /> Students
            </div>
            <p className="mt-1 font-display text-2xl text-ink">4,820</p>
            <Sparkline points={[12, 18, 15, 22, 26, 24, 32]} />
          </FloatingCard>

          <FloatingCard className="-right-2 top-28 w-[178px] sm:-right-8" delay={0.55}>
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted">
              <BedDoubleIcon className="h-3.5 w-3.5 text-primary" /> Occupancy
            </div>
            <div className="mt-1 flex items-end justify-between">
              <p className="font-display text-2xl text-ink">92.4%</p>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-primary">
                <TrendingUpIcon className="h-3 w-3" /> 3.1
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '92%' }}
                transition={{ duration: 1.4, delay: 0.9, ease }}
                className="h-full rounded-full bg-primary" />

            </div>
          </FloatingCard>

          <FloatingCard className="bottom-24 -left-2 w-[196px] sm:-left-12" delay={0.7}>
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Live activity</p>
            <ul className="mt-2 space-y-2">
              {[
                ['Room B-214 allocated', 'now'],
                ['Fee received · ₹18,000', '2m'],
                ['Visitor checked in', '4m']].
                map(([text, time]) =>
                  <li key={text} className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="flex items-center gap-1.5 text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {text}
                    </span>
                    <span className="text-muted">{time}</span>
                  </li>
                )}
            </ul>
          </FloatingCard>

          <FloatingCard className="-bottom-2 right-0 w-[212px] sm:-right-6" delay={0.85}>
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-canvas">
                <SparklesIcon className="h-3.5 w-3.5" />
              </span>
              <p className="text-[12px] font-semibold text-ink">Iceland Assistant</p>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              “Block C will hit full occupancy on Friday. Shall I open 12 beds in Block D?”
            </p>
            <div className="mt-2.5 flex gap-1.5">
              <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-canvas">Yes, open</span>
              <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">Later</span>
            </div>
          </FloatingCard>
        </div>
      </div>

      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative mx-auto mt-16 flex w-fit flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted">

        <MouseIcon className="h-4 w-4 text-primary" />
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          Scroll
        </motion.span>
      </motion.a>
    </section>);

}