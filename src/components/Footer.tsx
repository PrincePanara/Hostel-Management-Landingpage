import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  MessageCircleIcon,
  ArrowRightIcon,
  QrCodeIcon,
  AppleIcon,
  PlayIcon,
  GlobeIcon,
  MoonIcon,
  SunIcon,
  CheckIcon
} from
  'lucide-react';
import { Logo } from './ui/Logo';
import { Counter } from './ui/Counter';
import { footerStats } from '../data/site';

const FOOTER_ILLO = "/20f9a998-01f2-4dd1-a892-b85250bb4b04.jpg";

const quickLinks = [
  { group: 'Product', items: ['Features', 'Bed maps', 'Mobile apps'] },
  { group: 'Solutions', items: ['Universities', 'Private hostels', 'Co-living'] },
  { group: 'Resources', items: ['Documentation', 'Blog', 'Status'] },
  { group: 'Company', items: ['Pricing', 'Careers', 'Contact'] }];


export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <footer className="relative mt-10 w-full overflow-hidden bg-ink text-canvas">
      <div className="absolute inset-x-0 -top-px" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-[70px] w-full sm:h-[110px]">
          <path d="M0,120 C360,0 1080,0 1440,120 Z" fill="#FCFBF7" />
        </svg>
      </div>

      <img src={FOOTER_ILLO} alt="" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] w-full object-cover opacity-[0.07] mix-blend-screen" />
      <div className="blob pointer-events-none absolute -left-24 top-40 h-[360px] w-[360px] bg-primary" aria-hidden="true" />
      <div className="blob pointer-events-none absolute -right-20 bottom-0 h-[320px] w-[320px] bg-accent/50" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-10 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Logo size={44} inverted />
            <p className="mt-6 max-w-md font-display text-[26px] leading-[1.2] tracking-tight text-canvas/90 sm:text-[32px]">
              We started with one overbooked hostel and a paper register. Today Iceland keeps 15,000 rooms calm.
            </p>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-canvas/55">
              Built by people who have run night shifts, chased fee dues and settled roommate disputes — for everyone still doing it.
            </p>


          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-card border border-canvas/12 bg-canvas/[0.05] p-5 backdrop-blur-sm sm:col-span-2">
              <div className="grid gap-6 sm:grid-cols-2">
                {quickLinks.map((col) =>
                  <div key={col.group}>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">{col.group}</p>
                    <ul className="mt-3 space-y-2">
                      {col.items.map((item) =>
                        <li key={item}>
                          <a href="#top" className="group inline-flex items-center gap-1.5 text-[14px] text-canvas/65 transition-colors hover:text-canvas">
                            {item}
                            <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-card border border-canvas/12 bg-canvas/[0.05] p-5 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Contact</p>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-canvas/65">
                <li className="flex items-center gap-2.5">
                  <MailIcon className="h-4 w-4 text-accent" /> hello@havyn.com
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneIcon className="h-4 w-4 text-accent" /> +1 (415) 555-0148
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> 44 Fern Court, Lisbon, PT
                </li>
              </ul>
              <button
                type="button"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5">

                <MessageCircleIcon className="h-4 w-4" /> Live chat
              </button>
            </div>

            <div className="rounded-card border border-canvas/12 bg-canvas/[0.05] p-5 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Newsletter</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-canvas/65">Monthly notes on running better student housing.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="mt-4 space-y-2">

                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@hostel.com"
                  className="w-full rounded-full border border-canvas/15 bg-ink/50 px-4 py-2.5 text-[13.5px] text-canvas placeholder:text-canvas/35 focus:border-accent" />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-canvas transition-colors hover:bg-primary-soft">

                  {subscribed ?
                    <>
                      <CheckIcon className="h-4 w-4" /> Subscribed
                    </> :

                    'Subscribe'
                  }
                </button>
              </form>
              <p className="mt-2.5 text-[11.5px] leading-relaxed text-canvas/40">No spam. Unsubscribe in one click.</p>
            </div>

            <div className="rounded-card border border-canvas/12 bg-canvas/[0.05] p-5 backdrop-blur-sm sm:col-span-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Download the app</p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a href="/apk/base.apk" download="base.apk" className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-canvas/12 bg-ink/40 px-4 py-2.5 transition-colors hover:border-accent/40">
                  <span className="block text-[13px] font-semibold uppercase tracking-wider">Download APK</span>
                </a>
                <span className="grid h-[52px] w-[52px] place-items-center rounded-2xl border border-canvas/12 bg-ink/40 text-accent">
                  <QrCodeIcon className="h-7 w-7" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-3.5 rounded-xl2 border border-canvas/12 bg-canvas/[0.05] p-6 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4">
          {footerStats.map((stat) =>
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-[38px] leading-none text-accent">
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.suffix === '%' ? 1 : 0} />
              </p>
              <p className="mt-1.5 text-[13px] text-canvas/55">{stat.label}</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-canvas/10 pt-6 sm:flex-row">
          <p className="text-[12.5px] text-canvas/45">© 2026 Iceland Hostel Systems. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {['Privacy Policy', 'Terms', 'Cookie Settings'].map((l) =>
              <a key={l} href="#top" className="text-[12.5px] text-canvas/45 transition-colors hover:text-canvas">
                {l}
              </a>
            )}
          </div>
        </div>

        {/* Developer Credit */}
        <div className="mt-8 border-t border-canvas/5 pt-6 flex justify-center w-full">
          <a href="#" className="group flex items-center gap-2 text-[12px] text-canvas/40 transition-all duration-300 hover:text-canvas/90">
            <div className="opacity-50 transition-opacity duration-300 group-hover:opacity-100">
              <img src="/avatar.png" alt="Prince Panara" className="w-5 h-5 rounded-full object-cover" />
            </div>
            <span className="font-medium tracking-wide">Made by Prince Panara</span>
          </a>
        </div>
      </div>
    </footer>);

}