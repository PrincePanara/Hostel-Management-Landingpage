import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis } from
'recharts';
import { InboxIcon } from 'lucide-react';
import { Section, SectionHeading } from './ui/Section';
import {
  revenueData,
  growthData,
  occupancyData,
  expenseSplit,
  feeCollection,
  roomUsage,
  activityFeed } from
'../data/analytics';

const tabs = ['Revenue', 'Students', 'Occupancy', 'Expenses'] as const;
type Tab = (typeof tabs)[number];

const axis = { stroke: '#4A4A44', fontSize: 11 };

function Panel({ title, subtitle, children, className = '' }: {title: string;subtitle?: string;children: React.ReactNode;className?: string;}) {
  return (
    <div className={`rounded-card border border-line bg-surface p-5 shadow-soft ${className}`}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-[14px] font-semibold tracking-tight text-ink">{title}</h3>
        {subtitle && <span className="text-[12px] text-muted">{subtitle}</span>}
      </div>
      {children}
    </div>);

}

function Skeleton() {
  return (
    <div className="h-[260px] animate-pulse space-y-3 p-1" aria-hidden="true">
      <div className="h-3 w-24 rounded-full bg-line" />
      <div className="flex h-[212px] items-end gap-3">
        {[45, 70, 55, 85, 62, 92, 74, 100].map((h, i) =>
        <div key={i} className="flex-1 rounded-t-lg bg-line" style={{ height: `${h}%` }} />
        )}
      </div>
    </div>);

}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-surface px-3 py-2 shadow-lift">
      <p className="text-[11px] uppercase tracking-wider text-muted">{label}</p>
      {payload.map((p: any) =>
      <p key={p.dataKey} className="text-[13px] font-semibold text-ink">
          {p.name}: {p.value}
        </p>
      )}
    </div>);

}

export function Analytics() {
  const [tab, setTab] = useState<Tab>('Revenue');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, [tab]);

  return (
    <Section id="analytics">
      <SectionHeading
        eyebrow="Analytics"
        title={
        <>
            Numbers you can take
            <br className="hidden sm:block" /> <span className="italic text-primary">straight to the board</span>
          </>
        }
        description="Live dashboards for revenue, growth, occupancy and expenses — plus an activity stream that shows exactly what happened, and when." />
      

      <div className="mt-12 rounded-xl2 border border-line bg-canvas p-3 shadow-lift sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Analytics views" className="flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1">
            {tabs.map((t) =>
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
              tab === t ? 'text-canvas' : 'text-muted hover:text-ink'}`
              }>
              
                {tab === t &&
              <motion.span layoutId="analytics-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              }
                <span className="relative">{t}</span>
              </button>
            )}
          </div>
          <span className="inline-flex items-center gap-2 text-[12px] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            Updated 12 seconds ago
          </span>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-3">
          <Panel
            title={
            tab === 'Revenue' ? 'Revenue vs expenses' : tab === 'Students' ? 'Student growth' : tab === 'Occupancy' ? 'Occupancy by block' : 'Expense analytics'
            }
            subtitle={tab === 'Revenue' ? 'in $000s' : tab === 'Students' ? 'per term' : tab === 'Occupancy' ? '% of beds' : '% of spend'}
            className="lg:col-span-2">
            
            <AnimatePresence mode="wait">
              {loading ?
              <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Skeleton />
                </motion.div> :

              <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    {tab === 'Revenue' ?
                  <AreaChart data={revenueData} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                        <defs>
                          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#BB5E3A" stopOpacity={0.32} />
                            <stop offset="100%" stopColor="#BB5E3A" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#E2E0D5" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axis} />
                        <YAxis tickLine={false} axisLine={false} tick={axis} />
                        <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#E2E0D5' }} />
                        <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#BB5E3A" strokeWidth={2.4} fill="url(#revGrad)" />
                        <Area type="monotone" dataKey="expense" name="Expense" stroke="#ECB37E" strokeWidth={2} fill="none" strokeDasharray="4 4" />
                      </AreaChart> :
                  tab === 'Students' ?
                  <BarChart data={growthData} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                        <CartesianGrid stroke="#E2E0D5" vertical={false} />
                        <XAxis dataKey="term" tickLine={false} axisLine={false} tick={axis} />
                        <YAxis tickLine={false} axisLine={false} tick={axis} />
                        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(236,179,126,0.18)' }} />
                        <Bar dataKey="students" name="Students" fill="#BB5E3A" radius={[8, 8, 0, 0]} barSize={34} />
                      </BarChart> :
                  tab === 'Occupancy' ?
                  <BarChart data={occupancyData} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 4 }}>
                        <CartesianGrid stroke="#E2E0D5" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={axis} />
                        <YAxis type="category" dataKey="block" tickLine={false} axisLine={false} tick={axis} width={26} />
                        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(236,179,126,0.18)' }} />
                        <Bar dataKey="occupancy" name="Occupancy" radius={[0, 8, 8, 0]} barSize={22}>
                          {occupancyData.map((d) =>
                      <Cell key={d.block} fill={d.occupancy < 70 ? '#ECB37E' : '#BB5E3A'} />
                      )}
                        </Bar>
                      </BarChart> :

                  <PieChart>
                        <Tooltip content={<ChartTooltip />} />
                        <Pie data={expenseSplit} dataKey="value" nameKey="name" innerRadius={62} outerRadius={98} paddingAngle={3} stroke="none">
                          {expenseSplit.map((d) =>
                      <Cell key={d.name} fill={d.color} />
                      )}
                        </Pie>
                      </PieChart>
                  }
                  </ResponsiveContainer>
                </motion.div>
              }
            </AnimatePresence>
            {tab === 'Expenses' && !loading &&
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {expenseSplit.map((d) =>
              <span key={d.name} className="inline-flex items-center gap-2 text-[12px] text-muted">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                    {d.name} · <span className="text-ink">{d.value}%</span>
                  </span>
              )}
              </div>
            }
          </Panel>

          <div className="flex flex-col gap-3.5">
            <Panel title="Fee collection" subtitle="term to date">
              <div className="h-[104px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={feeCollection} margin={{ top: 6, right: 6, bottom: 0, left: -30 }}>
                    <XAxis dataKey="week" hide />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip content={<ChartTooltip />} />
                    <Line type="monotone" dataKey="collected" name="Collected" stroke="#BB5E3A" strokeWidth={2.4} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="font-display text-3xl text-ink">96.8%</p>
            </Panel>

            <Panel title="Room usage" subtitle="beds in use">
              <ul className="space-y-3">
                {roomUsage.map((r) =>
                <li key={r.label}>
                    <div className="mb-1 flex justify-between text-[12px]">
                      <span className="text-muted">{r.label}</span>
                      <span className="text-ink">
                        {r.used}/{r.total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                      <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.used / r.total * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-primary" />
                    
                    </div>
                  </li>
                )}
              </ul>
            </Panel>
          </div>

          <Panel title="Live activity" subtitle="today" className="lg:col-span-2">
            <ol className="relative space-y-4 border-l border-line pl-5">
              {activityFeed.map((a, i) =>
              <motion.li
                key={a.time}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative">
                
                  <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-primary" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-semibold text-ink">{a.time}</span>
                    <span className="rounded-full bg-accent-soft/60 px-2 py-0.5 text-[10.5px] font-medium uppercase tracking-wider text-primary">
                      {a.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-muted">{a.text}</p>
                </motion.li>
              )}
            </ol>
          </Panel>

          <Panel title="Escalations" subtitle="0 open">
            <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-dashed border-line bg-canvas text-primary">
                <InboxIcon className="h-6 w-6" />
              </span>
              <p className="text-[13.5px] font-semibold text-ink">Nothing needs you</p>
              <p className="max-w-[24ch] text-[12.5px] leading-relaxed text-muted">
                Every complaint was resolved inside its SLA this week.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </Section>);

}