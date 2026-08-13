import React from 'react';
import { motion } from 'framer-motion';

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`relative w-full px-5 py-24 sm:px-8 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px]">{children}</div>
    </section>);

}

export function Eyebrow({ children }: {children: React.ReactNode;}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </span>);

}

type HeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }: HeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-5 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
      
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-[3.4rem]">{title}</h2>
      {description && <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </motion.div>);

}

export function Reveal({
  children,
  delay = 0,
  className = ''




}: {children: React.ReactNode;delay?: number;className?: string;}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      
      {children}
    </motion.div>);

}