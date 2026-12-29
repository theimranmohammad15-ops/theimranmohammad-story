export interface SkillArea {
  index: string;
  title: string;
  description: string;
}

export interface SnapshotItem {
  label: string;
  value: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
];

export const TICKER_SKILLS: string[] = [
  'DIGITAL MARKETING',
  'MARKETING STRATEGY',
  'AI SPECIALIST',
  'DEVELOPER',
];

export const STATS: StatItem[] = [
  { value: '100+', label: 'CREATORS CONNECTED' },
  { value: '4–8', label: 'SPECIALIST TEAM' },
  { value: '∞', label: 'GROWTH MINDSET' },
];

export const SKILL_AREAS: SkillArea[] = [
  {
    index: '01',
    title: 'DIGITAL MARKETING',
    description:
      'Understanding audiences, marketing strategies and business growth.',
  },
  {
    index: '02',
    title: 'MARKETING STRATEGY',
    description:
      'Developing marketing approaches, positioning and practical growth strategies.',
  },
  {
    index: '03',
    title: 'AI SPECIALIST',
    description:
      'Exploring LLMs, AI agents and intelligent automation.',
  },
  {
    index: '04',
    title: 'DEVELOPER',
    description:
      'Building websites, applications and technology systems.',
  },
];

export const SNAPSHOT_ITEMS: SnapshotItem[] = [
  { label: 'NAME', value: 'Imran Mohammad' },
  { label: 'BRAND', value: 'theimranmohammad' },
  { label: 'IDENTITY', value: 'Creative Developer & Innovator' },
  { label: 'BASED', value: 'India' },
  { label: 'MILESTONE', value: '₹1 Lakh+ in 6 Months' },
  {
    label: 'CURRENT FOCUS',
    value: 'Technology · LLMs · AI Agents',
  },
];
