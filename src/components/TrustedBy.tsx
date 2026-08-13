import React from 'react';
import { StarIcon, AwardIcon, ShieldCheckIcon, BadgeCheckIcon } from 'lucide-react';
import { Section, Reveal } from './ui/Section';

const partners = [
  'Darshan University',
  'Marwadi University',
  'Atmiya University',
  'RK University',
];


const proof = [
  { icon: StarIcon, headline: '4.9 / 5', sub: 'G2 average across 620 reviews' },
  { icon: AwardIcon, headline: 'Best PropTech 2026', sub: 'Student Housing Awards' },
  { icon: ShieldCheckIcon, headline: 'SOC 2 Type II', sub: 'Independently audited' },
  { icon: BadgeCheckIcon, headline: '98% retention', sub: 'Operators renewing yearly' }];


export function TrustedBy() {
  return (
    <Section className="pt-6 md:pt-10">
      <Reveal>
        <div className="overflow-hidden rounded-xl2 border border-line bg-surface shadow-soft">
          <div className="flex flex-col gap-6 border-b border-line px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <p className="max-w-[220px] text-sm leading-relaxed text-muted">
              Trusted by universities and hostel groups in 14 countries
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {partners.map((name) =>
                <span
                  key={name}
                  className="font-display text-lg tracking-tight text-ink/45 transition-colors duration-300 hover:text-primary">

                  {name}
                </span>
              )}
            </div>
          </div>

          <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {proof.map(({ icon: Icon, headline, sub }) =>
              <div key={headline} className="group flex items-start gap-3 px-6 py-6 transition-colors hover:bg-accent-soft/25 sm:px-9">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-accent-soft/60 text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xl leading-tight text-ink">{headline}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{sub}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>);

}