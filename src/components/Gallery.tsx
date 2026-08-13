import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboardIcon, BedDoubleIcon, ReceiptIcon, FingerprintIcon } from 'lucide-react';
import { Section, SectionHeading } from './ui/Section';

const views = [
  {
    key: 'Console',
    icon: LayoutDashboardIcon,
    caption: 'The owner console — every property on one page.',
    render: () =>
      <div className="grid h-full grid-cols-3 gap-2.5">
        {['Block A', 'Block B', 'Block C', 'Block D', 'Block E', 'Block F'].map((b, i) =>
          <div key={b} className="rounded-xl border border-line bg-canvas p-3">
            <p className="text-[11px] text-muted">{b}</p>
            <p className="font-display text-xl text-ink">{[97, 94, 99, 61, 88, 92][i]}%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary" style={{ width: `${[97, 94, 99, 61, 88, 92][i]}%` }} />
            </div>
          </div>
        )}
      </div>

  },
  {
    key: 'Bed map',
    icon: BedDoubleIcon,
    caption: 'Drag-and-drop bed maps with live clash detection.',
    render: () =>
      <div className="grid h-full grid-cols-10 gap-1.5">
        {Array.from({ length: 60 }).map((_, i) =>
          <span key={i} className={`rounded-[5px] ${i % 11 === 0 ? 'bg-line' : i % 7 === 0 ? 'bg-accent' : 'bg-primary/80'}`} />
        )}
      </div>

  },
  {
    key: 'Fees',
    icon: ReceiptIcon,
    caption: 'Ledgers, receipts and reminders that reconcile themselves.',
    render: () =>
      <ul className="flex h-full flex-col justify-between gap-2">
        {['Prince Panara', 'Shyam Gadara', 'Dharmik Aghara', 'Jitu Santoki', 'Rikit Soriya'].map((n, i) =>
          <li key={n} className="flex items-center justify-between rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[13px]">
            <span className="text-ink">{n}</span>
            <span className={i === 3 ? 'text-accent' : 'text-primary'}>{i === 3 ? 'Due ₹6,400' : 'Paid'}</span>
          </li>
        )}
      </ul>

  },
  {
    key: 'Attendance',
    icon: FingerprintIcon,
    caption: 'Biometric punches streaming in from every gate.',
    render: () =>
      <div className="flex h-full items-end gap-2">
        {[42, 68, 55, 88, 74, 96, 61, 83, 70, 92, 58, 79].map((h, i) =>
          <motion.span
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 rounded-t-lg bg-primary/85" />

        )}
      </div>

  }];


export function Gallery() {
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Inside the product"
        title={
          <>
            Four surfaces your team
            <br className="hidden sm:block" /> will <span className="italic text-primary">live in daily</span>
          </>
        } />


      <div className="mt-12 grid gap-3.5 lg:grid-cols-[280px_1fr]">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {views.map((v, i) => {
            const Icon = v.icon;
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex items-center gap-3 rounded-card border px-4 py-3.5 text-left transition-all ${active === i ?
                    'border-primary/35 bg-primary/[0.06] shadow-soft' :
                    'border-line bg-surface hover:-translate-y-0.5 hover:border-primary/25'}`
                }>

                <span className={`grid h-9 w-9 place-items-center rounded-[11px] ${active === i ? 'bg-primary text-canvas' : 'bg-canvas text-primary border border-line'}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[14px] font-semibold tracking-tight text-ink">{v.key}</span>
              </button>);

          })}
        </div>

        <motion.div
          key={view.key}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl2 border border-line bg-surface p-5 shadow-lift sm:p-7">

          <div className="h-[300px] sm:h-[340px]">{view.render()}</div>
          <p className="mt-5 border-t border-line pt-4 text-[13.5px] text-muted">{view.caption}</p>
        </motion.div>
      </div>
    </Section>);

}