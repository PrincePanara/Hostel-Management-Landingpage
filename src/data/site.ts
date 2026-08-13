import {
  UsersIcon,
  BedDoubleIcon,
  DoorOpenIcon,
  GaugeIcon,
  WalletIcon,
  BriefcaseIcon,
  LogInIcon,
  MessageSquareWarningIcon,
  ReceiptIcon,
  ZapIcon,
  KeyRoundIcon,
  FingerprintIcon,
  ShirtIcon,
  PackageIcon,
  WrenchIcon,
  SparklesIcon,
  FileBarChartIcon,
  BellIcon,
  ShieldCheckIcon,
  Building2Icon,
  CalendarCheckIcon,
  WifiIcon,
  CctvIcon,
  LockKeyholeIcon,
  DumbbellIcon,
  CarFrontIcon,
  BookOpenIcon,
  UtensilsIcon,
  StethoscopeIcon,
  BatteryChargingIcon,
  BrushIcon,
  GamepadIcon
} from
  'lucide-react';

export const navLinks = [
  { label: 'Product', href: '#features' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Intelligence', href: '#landingpage' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Pricing', href: '#pricing' }];


export type StatCard = {
  label: string;
  value: string;
  numeric: number;
  suffix?: string;
  prefix?: string;
  delta: string;
  up: boolean;
  icon: typeof UsersIcon;
  spark: number[];
};

export const statCards: StatCard[] = [
  { label: 'Total Students', value: '4,820', numeric: 4820, delta: '+8.2%', up: true, icon: UsersIcon, spark: [12, 18, 15, 22, 26, 24, 32] },
  { label: 'Hostel Capacity', value: '5,400', numeric: 5400, delta: '+2 blocks', up: true, icon: Building2Icon, spark: [20, 20, 22, 24, 24, 28, 30] },
  { label: 'Available Rooms', value: '186', numeric: 186, delta: '−12 today', up: false, icon: DoorOpenIcon, spark: [30, 28, 26, 24, 20, 18, 14] },
  { label: 'Occupancy Rate', value: '92.4', numeric: 92.4, suffix: '%', delta: '+3.1%', up: true, icon: GaugeIcon, spark: [60, 66, 70, 74, 80, 86, 92] },
  { label: 'Monthly Revenue', value: '48.2', numeric: 48.2, prefix: '$', suffix: 'K', delta: '+11.4%', up: true, icon: WalletIcon, spark: [22, 26, 30, 28, 36, 40, 48] },
  { label: 'Staff Members', value: '124', numeric: 124, delta: '+6 hires', up: true, icon: BriefcaseIcon, spark: [10, 12, 12, 14, 16, 18, 20] },
  { label: 'Visitor Entries', value: '312', numeric: 312, delta: 'today', up: true, icon: LogInIcon, spark: [8, 14, 10, 18, 22, 19, 26] },
  { label: 'Pending Complaints', value: '7', numeric: 7, delta: '−64%', up: false, icon: MessageSquareWarningIcon, spark: [26, 22, 18, 14, 11, 9, 7] },
  { label: 'Fee Collection', value: '96.8', numeric: 96.8, suffix: '%', delta: '+4.6%', up: true, icon: ReceiptIcon, spark: [70, 74, 78, 82, 88, 92, 96] },
  { label: 'Electricity Usage', value: '18.4', numeric: 18.4, suffix: ' MWh', delta: '−9.2%', up: false, icon: ZapIcon, spark: [30, 28, 27, 25, 22, 20, 18] }];


export type Feature = {
  title: string;
  description: string;
  icon: typeof UsersIcon;
  span: string;
  tone?: 'primary' | 'accent' | 'plain';
};

export const features: Feature[] = [
  { title: 'Student Management', description: 'One living record per resident — admission, documents, guardians, discipline and exit, all in a single timeline.', icon: UsersIcon, span: 'md:col-span-2 md:row-span-2', tone: 'primary' },
  { title: 'Room Allocation', description: 'Drag-and-drop bed maps with clash detection.', icon: BedDoubleIcon, span: 'md:col-span-2', tone: 'accent' },
  { title: 'Hostel Booking', description: 'Public booking pages with live availability.', icon: CalendarCheckIcon, span: 'md:col-span-2' },
  { title: 'Staff Management', description: 'Shifts, duty rosters and payroll exports.', icon: BriefcaseIcon, span: 'md:col-span-2' },
  { title: 'Visitor Entry', description: 'Gate-pass QR with guardian approval.', icon: LogInIcon, span: 'md:col-span-2' },
  { title: 'Biometric Attendance', description: 'Face and fingerprint devices sync in real time; late-entry alerts reach wardens in seconds.', icon: FingerprintIcon, span: 'md:col-span-2 md:row-span-2', tone: 'accent' },
  { title: 'Fee Collection', description: 'Installments, reminders, receipts, reconciliation.', icon: ReceiptIcon, span: 'md:col-span-2' },
  { title: 'Complaint System', description: 'Ticketing with SLA timers and escalation.', icon: MessageSquareWarningIcon, span: 'md:col-span-2' },
  { title: 'Laundry', description: 'Bag tracking with per-cycle billing.', icon: ShirtIcon, span: 'md:col-span-2' },
  { title: 'Inventory', description: 'Stock, vendors and consumption trends.', icon: PackageIcon, span: 'md:col-span-2' },
  { title: 'Maintenance', description: 'Preventive schedules and work orders.', icon: WrenchIcon, span: 'md:col-span-2' },
  { title: 'AI Analytics', description: 'Ask a question in plain language, get the chart, the cohort and the recommended action.', icon: SparklesIcon, span: 'md:col-span-4', tone: 'primary' },
  { title: 'Reports', description: 'Board-ready PDFs on a schedule.', icon: FileBarChartIcon, span: 'md:col-span-2' },
  { title: 'Notifications', description: 'SMS, email, push and WhatsApp in one flow.', icon: BellIcon, span: 'md:col-span-2' },
  { title: 'Security', description: 'Role-based access, audit logs, SSO.', icon: ShieldCheckIcon, span: 'md:col-span-2' },
  { title: 'Multi Hostel Support', description: 'Run 2 or 200 properties from one console.', icon: Building2Icon, span: 'md:col-span-2', tone: 'accent' }];


export const facilities = [
  { name: 'High-Speed Wi-Fi', meta: '1 Gbps · 100% coverage', icon: WifiIcon },
  { name: 'CCTV', meta: '240 cameras · 30-day retention', icon: CctvIcon },
  { name: 'Smart Locks', meta: 'Mobile key · audit trail', icon: LockKeyholeIcon },
  { name: 'Laundry', meta: 'Tracked bags · 24h turnaround', icon: ShirtIcon },
  { name: 'Gym', meta: 'Slot booking · 6am–11pm', icon: DumbbellIcon },
  { name: 'Parking', meta: 'Plate recognition · 320 bays', icon: CarFrontIcon },
  { name: 'Library', meta: 'Silent zones · seat reservation', icon: BookOpenIcon },
  { name: 'Cafeteria', meta: 'Meal plans · dietary tags', icon: UtensilsIcon },
  { name: 'Medical Support', meta: 'On-call nurse · SOS button', icon: StethoscopeIcon },
  { name: 'Power Backup', meta: '100% UPS · solar assist', icon: BatteryChargingIcon },
  { name: 'Housekeeping', meta: 'Room QR · quality scoring', icon: BrushIcon },
  { name: 'Recreation Room', meta: 'Games · events calendar', icon: GamepadIcon }];


export const aiFeatures = [
  { title: 'AI Room Allocation', description: 'Matches roommates on sleep pattern, course and language, then fills beds to maximise occupancy.', metric: '+14% occupancy', icon: BedDoubleIcon },
  { title: 'AI Complaint Analysis', description: 'Clusters tickets into root causes and routes them to the right technician automatically.', metric: '−64% backlog', icon: MessageSquareWarningIcon },
  { title: 'AI Student Insights', description: 'Flags attendance and wellbeing risk early so wardens can intervene with context.', metric: '3.2× earlier', icon: UsersIcon },
  { title: 'AI Attendance Reports', description: 'Nightly narrative summaries of every block, written and delivered before 7am.', metric: '7 min saved/day', icon: FingerprintIcon },
  { title: 'AI Revenue Prediction', description: 'Forecasts fee inflow and churn per block with confidence bands you can defend.', metric: '±2.1% error', icon: WalletIcon },
  { title: 'AI Chat Assistant', description: 'Students ask about dues, laundry or gate passes and get answers instantly, in 22 languages.', metric: '82% deflected', icon: SparklesIcon }];


export const testimonials = [
  {
    quote:
      'We replaced four spreadsheets, a WhatsApp group and a paper gate register with Iceland. Occupancy went from 78% to 94% in two terms, and I finally trust the numbers I show the board.',
    name: 'Mahatma Gandhi',
    role: 'Owner, Meridian Residences',
    company: 'Meridian Residences · 6 hostels',
    rating: 5,
    photo: "/Gandhiji.png",
    stat: '+16% occupancy'
  },
  {
    quote:
      'Allocation for 2,400 students used to take our team eleven days. This year it took an afternoon, and roommate complaints dropped by more than half.',
    name: 'Kokila',
    role: 'Director of Housing',
    company: 'Iceland Hostel',
    rating: 5,
    photo: "/Kokila.png",
    stat: '11 days → 4 hours'
  },
  {
    quote:
      'Fee collection sits at 96% without anyone chasing payments manually. The audit trail alone was worth the switch when we went through compliance review.',
    name: 'Mr Been',
    role: 'Campus Operations Manager',
    company: 'Lakeside Student Living',
    rating: 5,
    photo: "/Mr been.png",
    stat: '96.8% collected'
  }];


export const pricingPlans = [
  {
    name: 'Starter',
    tagline: 'For a single hostel finding its feet.',
    monthly: 49,
    yearly: 39,
    popular: false,
    cta: 'Start free trial',
    features: ['Up to 150 beds', 'Student & room management', 'Fee collection + receipts', 'Visitor gate pass', 'Email support']
  },
  {
    name: 'Growth',
    tagline: 'For multi-block operators scaling fast.',
    monthly: 149,
    yearly: 119,
    popular: true,
    cta: 'Start free trial',
    features: ['Up to 1,200 beds', 'Everything in Starter', 'Biometric attendance', 'AI allocation & insights', 'Complaints with SLA', 'Priority support']
  },
  {
    name: 'Enterprise',
    tagline: 'For universities and hostel groups.',
    monthly: 0,
    yearly: 0,
    popular: false,
    cta: 'Contact sales',
    features: ['Unlimited beds & properties', 'SSO, SCIM & audit exports', 'Custom integrations', 'Dedicated success manager', '99.99% uptime SLA', 'On-prem biometric bridge']
  }];


export const comparisonRows = [
  { label: 'Beds included', starter: '150', growth: '1,200', enterprise: 'Unlimited' },
  { label: 'AI allocation', starter: false, growth: true, enterprise: true },
  { label: 'Biometric devices', starter: false, growth: true, enterprise: true },
  { label: 'Multi-hostel console', starter: false, growth: true, enterprise: true },
  { label: 'SSO & audit log', starter: false, growth: false, enterprise: true },
  { label: 'Uptime SLA', starter: '99.5%', growth: '99.9%', enterprise: '99.99%' }];


export const faqs = [
  { q: 'How long does migration take?', a: 'Most hostels are live in under a week. Import students, rooms and fee ledgers from Excel or your current system, and our team validates the first allocation run with you before you switch over.' },
  { q: 'Does it work with our existing biometric devices?', a: 'Yes. We support ZKTeco, eSSL, Hikvision and any device that exposes a standard push API. For on-premise setups we provide a lightweight bridge that syncs punches every 30 seconds.' },
  { q: 'Can students pay fees online?', a: 'Students pay by card, UPI, bank transfer or wallet from the mobile app. Receipts, reconciliation and due reminders are generated automatically, and partial payments are supported.' },
  { q: 'Is our student data secure?', a: 'Data is encrypted in transit and at rest, isolated per tenant, and hosted in the region you choose. We are SOC 2 Type II certified, GDPR compliant, and provide a full audit log of every record access.' },
  { q: 'What happens if we outgrow our plan?', a: 'Nothing breaks. You are prompted to upgrade when you cross your bed count, billing is prorated to the day, and no data or configuration is lost in the move.' },
  { q: 'Do you offer training for wardens and staff?', a: 'Every plan includes onboarding sessions and an in-app academy. Growth and Enterprise customers get live training for each hostel team plus a dedicated onboarding engineer.' }];


export const integrations = ['Stripe', 'Razorpay', 'ZKTeco', 'Hikvision', 'Google Workspace', 'Microsoft 365', 'Slack', 'Twilio', 'Tally', 'Zapier', 'Okta', 'WhatsApp'];

export const timeline = [
  { year: '2019', title: 'One hostel, one spreadsheet', text: 'Iceland started as an internal tool for a 90-bed hostel drowning in paper registers.' },
  { year: '2021', title: 'Biometrics and gate passes', text: 'Attendance and visitor flows went digital; the first university group signed on.' },
  { year: '2023', title: 'Multi-property console', text: 'Operators began running dozens of buildings from one place, with unified fees.' },
  { year: '2025', title: 'AI allocation ships', text: 'Roommate matching and revenue forecasting move from beta to every Growth plan.' },
  { year: '2026', title: '500 hostels, 50k students', text: 'Iceland now manages 15,000+ rooms across 14 countries at 99.99% uptime.' }];


export const workflowSteps = [
  { title: 'Apply', text: 'Student applies from a public booking page with documents attached.' },
  { title: 'Allocate', text: 'AI proposes a bed; the warden approves in one tap.' },
  { title: 'Check in', text: 'QR check-in issues a smart key and registers biometrics.' },
  { title: 'Operate', text: 'Fees, laundry, complaints and visitors run on autopilot.' },
  { title: 'Report', text: 'Board-ready analytics land in the owner inbox every Monday.' }];


export const beforeAfter = [
  { label: 'Allocation time', before: '11 days', after: '4 hours' },
  { label: 'Occupancy', before: '78%', after: '94%' },
  { label: 'Fee collection', before: '71%', after: '96.8%' },
  { label: 'Complaint backlog', before: '134 open', after: '7 open' },
  { label: 'Monthly admin hours', before: '210 hrs', after: '38 hrs' }];


export const certifications = [
  { name: 'SOC 2 Type II', meta: 'Audited annually', icon: ShieldCheckIcon },
  { name: 'GDPR & DPDP', meta: 'Regional data residency', icon: LockKeyholeIcon },
  { name: 'ISO 27001', meta: 'Information security', icon: KeyRoundIcon },
  { name: 'AES-256', meta: 'At rest and in transit', icon: FingerprintIcon }];


export const systemStatus = [
  { name: 'API', uptime: '99.99%', ok: true },
  { name: 'Payments', uptime: '99.98%', ok: true },
  { name: 'Biometric sync', uptime: '99.95%', ok: true },
  { name: 'Notifications', uptime: '99.92%', ok: true }];


export const footerStats = [
  { value: 500, suffix: '+', label: 'Hostels' },
  { value: 50000, suffix: '+', label: 'Students' },
  { value: 15000, suffix: '+', label: 'Rooms' },
  { value: 99.9, suffix: '%', label: 'Uptime' }];