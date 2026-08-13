import React from 'react';
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
import { statCards } from '../data/site';
import { Sparkline } from './ui/Sparkline';

export function StatsMarquee() {
  const loop = [...statCards, ...statCards];

  return (
    <section id="stats" className="relative w-full overflow-hidden py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent" aria-hidden="true" />

      <div className="group flex w-max gap-4 px-4 animate-marquee hover:[animation-play-state:paused]">
        {loop.map((card, i) => {
          const Icon = card.icon;
          return (
            <article
              key={`${card.label}-${i}`}
              className="w-[228px] shrink-0 rounded-card border border-line bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
              
              <div className="flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-accent-soft/60 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  card.up ? 'bg-primary/10 text-primary' : 'bg-line/60 text-muted'}`
                  }>
                  
                  {card.up ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
                  {card.delta}
                </span>
              </div>
              <p className="mt-3 text-[12px] font-medium text-muted">{card.label}</p>
              <p className="font-display text-[28px] leading-tight text-ink">
                {card.prefix}
                {card.value}
                {card.suffix}
              </p>
              <Sparkline points={card.spark} color={card.up ? '#BB5E3A' : '#ECB37E'} />
            </article>);

        })}
      </div>
    </section>);

}