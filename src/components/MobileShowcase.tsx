import React from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  BellIcon,
  QrCodeIcon,
  CheckCircle2Icon,
  ClockIcon,
  CreditCardIcon,
  ChevronRightIcon,
  AppleIcon,
  PlayIcon
} from
  'lucide-react';
import { Section, SectionHeading, Reveal } from './ui/Section';

function Phone({
  children,
  label,
  tilt,
  z = 'z-10',
  className = ''






}: { children: React.ReactNode; label: string; tilt: number; z?: string; className?: string; }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate: tilt * 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, y: -14, scale: 1.03 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${z} ${className}`}>

      <div className="w-[236px] rounded-[38px] border border-line bg-ink/[0.04] p-2 shadow-lift">
        <div className="relative h-[476px] overflow-hidden rounded-[31px] border border-line bg-surface">
          <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-ink/85" aria-hidden="true" />
          <div className="h-full overflow-hidden px-4 pb-4 pt-9">{children}</div>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] font-medium uppercase tracking-[0.16em] text-muted">{label}</p>
    </motion.div>);

}

function Bar({ value, tone = 'primary' }: { value: number; tone?: 'primary' | 'accent'; }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full rounded-full ${tone === 'primary' ? 'bg-primary' : 'bg-accent'}`} />

    </div>);

}

function DashboardScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted">Good morning</p>
          <p className="text-[14px] font-semibold text-ink">Meridian Block A</p>
        </div>
        <span className="relative grid h-8 w-8 place-items-center rounded-full border border-line text-ink">
          <BellIcon className="h-3.5 w-3.5" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
      </div>

      <div className="rounded-2xl bg-primary p-3.5 text-canvas">
        <p className="text-[10px] uppercase tracking-wider opacity-80">Occupancy</p>
        <p className="font-display text-[30px] leading-none">92.4%</p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-canvas/25">
          <div className="h-full w-[92%] rounded-full bg-accent" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {[
          ['Revenue', '$48.2K'],
          ['Students', '4,820'],
          ['Rooms', '1,314'],
          ['Vacant', '186']].
          map(([k, v]) =>
            <div key={k} className="rounded-xl border border-line bg-canvas p-2.5">
              <p className="text-[9.5px] uppercase tracking-wider text-muted">{k}</p>
              <p className="text-[15px] font-semibold text-ink">{v}</p>
            </div>
          )}
      </div>

      <div className="rounded-xl border border-line bg-canvas p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted">Notifications</p>
        <ul className="mt-2 space-y-2">
          {['3 fee dues today', 'Block C water report', 'Visitor pass pending'].map((n) =>
            <li key={n} className="flex items-center gap-2 text-[11px] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {n}
            </li>
          )}
        </ul>
      </div>
    </div>);

}

function RoomScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="text-[14px] font-semibold text-ink">Rooms</p>
      <div className="flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-2 text-[11px] text-muted">
        <SearchIcon className="h-3.5 w-3.5" />
        Search room or student
      </div>

      <div className="rounded-2xl border border-line bg-canvas p-3">
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-semibold text-ink">B-214</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">3 / 4 beds</span>
        </div>
        <p className="mt-0.5 text-[10.5px] text-muted">Block B · Second floor · AC</p>
        <div className="mt-3 space-y-2">
          {['Prince Panara', 'Shyam Gadara', 'Jitu Santoki'].map((s) =>
            <div key={s} className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-2 text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-soft/70 text-[9px] font-semibold text-primary">
                  {s.split(' ').map((p) => p[0]).join('')}
                </span>
                {s}
              </span>
              <ChevronRightIcon className="h-3.5 w-3.5 text-muted" />
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-canvas p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted">Availability</p>
        <div className="mt-2 grid grid-cols-8 gap-1">
          {Array.from({ length: 32 }).map((_, i) =>
            <span
              key={i}
              className={`h-4 rounded-[4px] ${i % 7 === 0 ? 'bg-line' : i % 5 === 0 ? 'bg-accent' : 'bg-primary/80'}`} />

          )}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between rounded-2xl bg-ink p-3 text-canvas">
        <div>
          <p className="text-[10px] uppercase tracking-wider opacity-70">Check-in</p>
          <p className="text-[12px] font-semibold">Scan QR</p>
        </div>
        <QrCodeIcon className="h-8 w-8 text-accent" />
      </div>
    </div>);

}

function FeeScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="text-[14px] font-semibold text-ink">Fees</p>

      <div className="rounded-2xl border border-accent/50 bg-accent-soft/40 p-3.5">
        <p className="text-[10px] uppercase tracking-wider text-primary">Due in 4 days</p>
        <p className="font-display text-[28px] leading-none text-ink">₹18,000</p>
        <button
          type="button"
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-[11.5px] font-semibold text-canvas">

          <CreditCardIcon className="h-3.5 w-3.5" /> Pay now
        </button>
      </div>

      <div className="rounded-2xl border border-line bg-canvas p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted">Collection status</p>
        <div className="mt-2.5 space-y-2.5">
          {[
            ['Term 1', 100],
            ['Term 2', 96],
            ['Mess', 74]].
            map(([label, v]) =>
              <div key={label as string}>
                <div className="mb-1 flex justify-between text-[10.5px] text-muted">
                  <span>{label}</span>
                  <span className="text-ink">{v}%</span>
                </div>
                <Bar value={v as number} tone={v as number > 90 ? 'primary' : 'accent'} />
              </div>
            )}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-canvas p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted">Payment history</p>
        <ul className="mt-2 space-y-2">
          {[
            ['Term 1 fee', 'Paid', true],
            ['Laundry · Mar', 'Paid', true],
            ['Mess · Apr', 'Pending', false]].
            map(([label, status, ok]) =>
              <li key={label as string} className="flex items-center justify-between text-[11px]">
                <span className="text-ink">{label}</span>
                <span className={`inline-flex items-center gap-1 ${ok ? 'text-primary' : 'text-muted'}`}>
                  {ok ? <CheckCircle2Icon className="h-3.5 w-3.5" /> : <ClockIcon className="h-3.5 w-3.5" />}
                  {status}
                </span>
              </li>
            )}
        </ul>
      </div>
    </div>);

}

export function MobileShowcase() {
  return (
    <Section id="mobile" className="overflow-hidden">
      <div className="blob pointer-events-none absolute left-1/2 top-24 h-[420px] w-[520px] -translate-x-1/2 bg-accent/70" aria-hidden="true" />

      <SectionHeading
        eyebrow="Mobile"
        title={
          <>
            The hostel in a pocket —
            <br className="hidden sm:block" /> for <span className="italic text-primary">wardens and students alike</span>
          </>
        }
        description="Students pay dues, raise complaints and check in with a QR. Wardens approve allocations and gate passes from the same app, offline-tolerant and instant." />


      <div className="relative mt-16 flex flex-wrap items-start justify-center gap-6 sm:gap-2">
        <Phone label="Dashboard" tilt={-7} className="sm:mr-[-18px] sm:mt-10">
          <DashboardScreen />
        </Phone>
        <Phone label="Room management" tilt={0} z="z-20">
          <RoomScreen />
        </Phone>
        <Phone label="Fee management" tilt={7} className="sm:ml-[-18px] sm:mt-10">
          <FeeScreen />
        </Phone>
      </div>

      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-16 flex w-fit flex-col items-center gap-5 rounded-xl2 border border-line bg-surface px-6 py-6 shadow-soft sm:flex-row sm:gap-7 sm:px-8">
          <a
            href="/apk/base.apk"
            download="base.apk"
            className="flex items-center justify-center gap-3 rounded-2xl bg-ink px-8 py-3 text-canvas transition-transform hover:-translate-y-0.5">
            <span className="text-center leading-tight">
              <span className="block text-[15px] font-semibold uppercase tracking-wider">Download APK</span>
            </span>
          </a>
          <div className="flex items-center gap-3 border-line sm:border-l sm:pl-7">
            <span className="grid h-14 w-14 place-items-center rounded-xl border border-line bg-canvas text-ink">
              <QrCodeIcon className="h-9 w-9" />
            </span>
            <p className="max-w-[130px] text-[12px] leading-snug text-muted">Scan to install on your phone</p>
          </div>
        </div>
      </Reveal>
    </Section>);

}