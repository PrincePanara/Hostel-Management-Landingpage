import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, MinusIcon, SparklesIcon } from 'lucide-react';
import { pricingPlans, comparisonRows } from '../data/site';
import { Section, SectionHeading, Reveal } from './ui/Section';

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <Section id="pricing" className="bg-surface">
      <SectionHeading
        eyebrow="Pricing"
        title={
        <>
            Priced per bed, not
            <br className="hidden sm:block" /> <span className="italic text-primary">per headache</span>
          </>
        }
        description="Every plan includes unlimited staff seats, the mobile apps and free migration. No setup fees, cancel any time." />
      

      <div className="mt-9 flex justify-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas p-1">
          {[
          { label: 'Monthly', val: false },
          { label: 'Yearly · save 20%', val: true }].
          map((opt) =>
          <button
            key={opt.label}
            type="button"
            onClick={() => setYearly(opt.val)}
            aria-pressed={yearly === opt.val}
            className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
            yearly === opt.val ? 'text-canvas' : 'text-muted hover:text-ink'}`
            }>
            
              {yearly === opt.val &&
            <motion.span layoutId="price-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            }
              <span className="relative">{opt.label}</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-3.5 lg:grid-cols-3">
        {pricingPlans.map((plan, i) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col rounded-xl2 border p-7 transition-all duration-300 hover:-translate-y-2 ${
              plan.popular ?
              'border-primary/35 bg-canvas shadow-lift' :
              'border-line bg-canvas shadow-soft hover:border-primary/25 hover:shadow-lift'}`
              }>
              
              {plan.popular &&
              <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-canvas shadow-glow">
                  <SparklesIcon className="h-3 w-3" /> Most popular
                </span>
              }
              <h3 className="font-display text-2xl text-ink">{plan.name}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{plan.tagline}</p>

              <div className="mt-7 flex items-end gap-2">
                {price === 0 ?
                <span className="font-display text-[42px] leading-none text-ink">Custom</span> :

                <>
                    <span className="font-display text-[46px] leading-none text-ink">${price}</span>
                    <span className="pb-1.5 text-[13px] text-muted">/ month</span>
                  </>
                }
              </div>
              <p className="mt-1 text-[12px] text-muted">{price === 0 ? 'Volume pricing for 5,000+ beds' : yearly ? 'billed annually' : 'billed monthly'}</p>

              <a
                href="#cta"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-[14px] font-semibold transition-all ${
                plan.popular ?
                'bg-primary text-canvas shadow-glow hover:bg-primary-deep' :
                'border border-line bg-surface text-ink hover:border-primary/40'}`
                }>
                
                {plan.cta}
              </a>

              <ul className="mt-7 space-y-3 border-t border-line pt-6">
                {plan.features.map((f) =>
                <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                )}
              </ul>
            </motion.article>);

        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 overflow-hidden rounded-xl2 border border-line bg-canvas">
          <div className="grid grid-cols-4 gap-3 border-b border-line px-5 py-4 text-[12px] font-medium uppercase tracking-[0.14em] text-muted sm:px-8">
            <span>Compare</span>
            <span>Starter</span>
            <span className="text-primary">Growth</span>
            <span>Enterprise</span>
          </div>
          {comparisonRows.map((row) =>
          <div
            key={row.label}
            className="grid grid-cols-4 items-center gap-3 border-b border-line px-5 py-3.5 text-[13.5px] transition-colors last:border-b-0 hover:bg-accent-soft/25 sm:px-8">
            
              <span className="font-medium text-ink">{row.label}</span>
              {[row.starter, row.growth, row.enterprise].map((cell, i) =>
            <span key={i} className="text-muted">
                  {typeof cell === 'boolean' ?
              cell ?
              <CheckIcon className="h-4 w-4 text-primary" /> :

              <MinusIcon className="h-4 w-4 text-line" /> :


              cell
              }
                </span>
            )}
            </div>
          )}
        </div>
      </Reveal>
    </Section>);

}