import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { faqs } from '../data/site';
import { Section, SectionHeading } from './ui/Section';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title={
          <>
              Questions we get
              <br className="hidden sm:block" /> <span className="italic text-primary">before every demo</span>
            </>
          }
          description="Still unsure about something? Our team answers in under two hours on weekdays."
          className="lg:sticky lg:top-28 lg:self-start" />
        

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left">
                    
                    <span className={`text-[16px] font-medium tracking-tight transition-colors ${isOpen ? 'text-primary' : 'text-ink group-hover:text-primary'}`}>
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                      isOpen ? 'border-primary bg-primary text-canvas' : 'border-line text-muted group-hover:border-primary/40'}`
                      }>
                      
                      <PlusIcon className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen &&
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden">
                    
                      <p className="max-w-[62ch] pb-6 pr-12 text-[14.5px] leading-relaxed text-muted">{faq.a}</p>
                    </motion.div>
                  }
                </AnimatePresence>
              </div>);

          })}
        </div>
      </div>
    </Section>);

}