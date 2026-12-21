import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Youtube,
  Twitter,
  Download,
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  User,
  Sparkles,
  Send,
  Check,
  Copy,
  X,
  Menu,
  Award,
  Calendar,
  Building2,
  Printer,
  Code2,
  Palette,
  Layers,
  GitBranch,
  Lightbulb,
  Cpu,
  Globe,
  Terminal,
  Heart,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

/* ============================================================================
   CENTRALIZED PORTFOLIO CONFIGURATION
   Edit this object to customize text, images, skills, projects, and certificates.
   ============================================================================ */
const SITE_CONFIG = {
  name: 'Aynara',
  greeting: "Hello, I'm 👋",
  titlePrefix: 'Web Developer &',
  titleHighlight: 'Creative Designer',
  heroDescription:
    'I build beautiful, functional and modern web experiences with passion and creativity.',

  // Replace these paths in /public/images/ to swap the hero background / about portrait
  heroBackground: '/images/hero-bg.png',
  aboutImage: '/images/about-girl.png',

  about: {
    shortBio:
      "I'm a passionate web developer and creative designer who loves turning ideas into reality. I enjoy exploring new technologies, creating beautiful interfaces, and learning something new every day.",
    extendedBio:
      'From wireframing atmospheric dark-mode interfaces in Figma to engineering responsive React & Next.js web applications, I focus on clean architecture, smooth micro-interactions, and memorable visual storytelling.',
    location: '', // Add her city/country before publishing (row stays hidden while empty)
    email: '', // Add a real contact email before publishing (row/card stay hidden while empty)
    funFact:
      'Night-owl coder fueled by Ethiopian coffee, lo-fi synth playlists, and subtle purple UI glows.',
  },

  // Add only real profile URLs here. Empty by default to avoid misleading links.
  socials: [],

  // Add, remove, or reorder skills freely
  skills: [
    { name: 'React', category: 'Frontend', color: '#38BDF8', icon: 'react' },
    { name: 'Next.js', category: 'Framework', color: '#E2E8F0', icon: 'nextjs' },
    { name: 'TypeScript', category: 'Language', color: '#60A5FA', icon: 'typescript' },
    { name: 'Tailwind CSS', category: 'Styling', color: '#22D3EE', icon: 'tailwind' },
    { name: 'UI/UX Design', category: 'Design', color: '#C45BFF', icon: 'uiux' },
    { name: 'Figma', category: 'Prototyping', color: '#F472B6', icon: 'figma' },
    { name: 'Git & GitHub', category: 'Workflow', color: '#E2E8F0', icon: 'git' },
    { name: 'Problem Solving', category: 'Core', color: '#818CF8', icon: 'problem' },
  ],

  // Update project links, preview styles, and descriptions below
  projects: [
    {
      id: 'modern-portfolio',
      title: 'Portfolio UI Concept',
      shortDescription: 'A concept portfolio exploring responsive layouts and visual design.',
      fullDescription:
        'A dark-mode personal portfolio built with responsive grids, custom SVG atmospheric waves, interactive project modals, and accessible keyboard navigation.',
      technologies: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
      liveUrl: '',
      repoUrl: '',
      previewTheme: 'portfolio',
      highlights: [
        'Deep obsidian #08050F theme with custom neon violet glow layers',
        'Smooth section scroll-spying and lightweight CSS animations',
        'Centralized configuration for effortless content updates',
      ],
    },
    {
      id: 'ecommerce-app',
      title: 'Storefront UI Concept',
      shortDescription: 'A concept storefront focused on product browsing and shopping UX.',
      fullDescription:
        'An end-to-end modern e-commerce storefront featuring dynamic product filtering, slide-over shopping bag state, variant selectors, and streamlined checkout UX.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe UI'],
      liveUrl: '',
      repoUrl: '',
      previewTheme: 'ecommerce',
      highlights: [
        'Instant category filtering & live search with zero page reloads',
        'Persistent cart drawer with quantity controls & promo calculations',
        'Mobile-first product gallery with smooth transitions',
      ],
    },
    {
      id: 'admin-dashboard',
      title: 'Dashboard UI Concept',
      shortDescription: 'A dashboard concept exploring data cards, charts, and responsive layouts.',
      fullDescription:
        'An executive analytics and operations dashboard featuring real-time KPI telemetry, interactive SVG revenue & traffic charts, role-based access tables, and exportable reports.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
      liveUrl: '',
      repoUrl: '',
      previewTheme: 'dashboard',
      highlights: [
        'Interactive multi-series area and bar charts in dark violet theme',
        'Sortable, filterable activity logs with status badges',
        'Responsive collapsible sidebar for desktop, tablet, and mobile',
      ],
    },
  ],

  // Add more certificates to this array anytime — the showcase automatically supports multiple!
  // Add real certificates here only. The section stays hidden until one is added.
  certificates: [],
};

/* ============================================================================
   CUSTOM DECORATIVE SVG COMPONENTS
   ============================================================================ */

const ButterflyIcon = ({ className = 'w-7 h-7', glow = true }) => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={glow ? { filter: 'drop-shadow(0 0 10px rgba(196, 91, 255, 0.8))' } : undefined}
  >
    <defs>
      <linearGradient id="butterflyGrad" x1="0" y1="0" x2="64" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D98BFF" />
        <stop offset="50%" stopColor="#A020F0" />
        <stop offset="100%" stopColor="#7B1FA2" />
      </linearGradient>
    </defs>
    {/* Left upper wing */}
    <path
      d="M30 27C25 13 10 4 4 11C-1 17 5 29 19 31C24 32 28 30 30 27Z"
      fill="url(#butterflyGrad)"
    />
    {/* Right upper wing */}
    <path
      d="M34 27C39 13 54 4 60 11C65 17 59 29 45 31C40 32 36 30 34 27Z"
      fill="url(#butterflyGrad)"
    />
    {/* Left lower wing */}
    <path
      d="M30 30C22 31 11 37 14 45C17 51 27 46 30 36V30Z"
      fill="url(#butterflyGrad)"
      fillOpacity="0.9"
    />
    {/* Right lower wing */}
    <path
      d="M34 30C42 31 53 37 50 45C47 51 37 46 34 36V30Z"
      fill="url(#butterflyGrad)"
      fillOpacity="0.9"
    />
    {/* Body & Antennae */}
    <rect x="30.8" y="18" width="2.4" height="22" rx="1.2" fill="#F3D9FF" />
    <path d="M31 18C29 13 26 11 24 10" stroke="#E0A3FF" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M33 18C35 13 38 11 40 10" stroke="#E0A3FF" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const SparkleStar = ({ className = 'w-4 h-4 text-[#C45BFF]' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
  </svg>
);

const HandDrawnHeart = ({ className = 'w-12 h-12 md:w-14 md:h-14' }) => (
  <svg
    viewBox="0 0 64 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ filter: 'drop-shadow(0 0 12px rgba(196, 91, 255, 0.85))' }}
  >
    <path
      d="M32 52C32 52 8 36.5 8 20.5C8 12.8 14 7.5 21 7.5C25.8 7.5 29.8 10.2 32 14.2C34.2 10.2 38.2 7.5 43 7.5C50 7.5 56 12.8 56 20.5C56 36.5 32 52 32 52Z"
      stroke="#C45BFF"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SectionWaveDivider = ({ flip = false }) => (
  <div className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180' : ''}`}>
    <svg
      viewBox="0 0 1440 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-10 md:h-14"
      preserveAspectRatio="none"
    >
      <path
        d="M0 38C240 6 480 66 720 35C960 4 1200 62 1440 30"
        stroke="url(#waveStroke)"
        strokeWidth="2"
        strokeOpacity="0.55"
      />
      <path
        d="M0 38C240 6 480 66 720 35C960 4 1200 62 1440 30V70H0V38Z"
        fill="url(#waveFill)"
      />
      <defs>
        <linearGradient id="waveStroke" x1="0" y1="35" x2="1440" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A020F0" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#C45BFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#A020F0" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="waveFill" x1="720" y1="0" x2="720" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A020F0" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#08050F" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const GlowingLaptopIllustration = () => (
  <div className="relative flex items-center justify-center py-4 select-none">
    <div className="absolute w-64 h-44 bg-[#A020F0]/25 blur-3xl rounded-full" />
    <svg viewBox="0 0 360 220" className="w-full max-w-[330px] drop-shadow-[0_12px_30px_rgba(160,32,240,0.45)]" fill="none">
      <defs>
        <linearGradient id="screenGrad" x1="65" y1="25" x2="255" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B0B6E" />
          <stop offset="55%" stopColor="#1D0836" />
          <stop offset="100%" stopColor="#110620" />
        </linearGradient>
        <linearGradient id="lidGlow" x1="60" y1="20" x2="260" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0A3FF" />
          <stop offset="50%" stopColor="#A020F0" />
          <stop offset="100%" stopColor="#5B1199" />
        </linearGradient>
      </defs>
      {/* Desk surface glow */}
      <ellipse cx="180" cy="182" rx="155" ry="18" fill="#A020F0" fillOpacity="0.18" />
      {/* Laptop screen */}
      <rect
        x="68"
        y="24"
        width="184"
        height="122"
        rx="12"
        fill="url(#screenGrad)"
        stroke="url(#lidGlow)"
        strokeWidth="2.5"
      />
      {/* Glowing Butterfly on Laptop Lid */}
      <g transform="translate(136, 65) scale(0.75)">
        <path d="M30 27C25 13 10 4 4 11C-1 17 5 29 19 31C24 32 28 30 30 27Z" fill="#D98BFF" />
        <path d="M34 27C39 13 54 4 60 11C65 17 59 29 45 31C40 32 36 30 34 27Z" fill="#D98BFF" />
        <path d="M30 30C22 31 11 37 14 45C17 51 27 46 30 36V30Z" fill="#C45BFF" />
        <path d="M34 30C42 31 53 37 50 45C47 51 37 46 34 36V30Z" fill="#C45BFF" />
        <rect x="30.8" y="18" width="2.4" height="22" rx="1.2" fill="#FFFFFF" />
      </g>
      {/* Laptop base */}
      <path
        d="M44 148H276L290 164C292 166.5 290.2 170 287 170H33C29.8 170 28 166.5 30 164L44 148Z"
        fill="#190E2B"
        stroke="#C45BFF"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <rect x="136" y="154" width="48" height="4" rx="2" fill="#C45BFF" fillOpacity="0.55" />
      {/* Coffee Mug */}
      <rect x="292" y="124" width="34" height="42" rx="7" fill="#1C1030" stroke="#C45BFF" strokeWidth="1.6" strokeOpacity="0.7" />
      <path d="M326 132H333C337.4 132 341 135.6 341 140V148C341 152.4 337.4 156 333 156H326" stroke="#C45BFF" strokeWidth="2" strokeOpacity="0.7" />
      <path d="M304 114C304 109 308 107 308 102" stroke="#E0A3FF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.6" />
      <path d="M314 116C314 111 318 109 318 104" stroke="#E0A3FF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.6" />
    </svg>
  </div>
);

/* ============================================================================
   PROJECT PREVIEW GRAPHICS (Rich UI Miniatures matching the Reference)
   ============================================================================ */
const ProjectPreviewArtwork = ({ theme }) => {
  if (theme === 'portfolio') {
    return (
      <div className="relative w-full h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#160B28] via-[#240E44] to-[#0B0614] border border-purple-500/20 p-3 flex items-center justify-between">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-gradient-to-tr from-[#A020F0] to-[#E0A3FF] opacity-80 blur-[1px] shadow-[0_0_35px_rgba(196,91,255,0.8)]" />
        <div className="relative z-10 w-[68%] h-full rounded-lg bg-[#08050F]/90 border border-purple-400/30 p-3 flex flex-col justify-between shadow-2xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C45BFF]" />
            <span className="w-2 h-2 rounded-full bg-purple-400/40" />
            <span className="w-2 h-2 rounded-full bg-purple-400/40" />
          </div>
          <div>
            <div className="h-2 w-14 rounded bg-[#C45BFF]/60 mb-1.5" />
            <div className="font-serif text-sm font-bold text-white">Aynara ♡</div>
            <div className="h-1.5 w-24 rounded bg-purple-200/30 mt-1" />
          </div>
          <div className="flex gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-[#A020F0] text-[9px] font-semibold">Projects</span>
            <span className="px-2 py-0.5 rounded-full border border-purple-400/40 text-[9px] text-purple-200">CV</span>
          </div>
        </div>
        <SparkleStar className="w-4 h-4 text-purple-200 relative z-10 animate-pulse" />
      </div>
    );
  }

  if (theme === 'ecommerce') {
    return (
      <div className="relative w-full h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#3B1266] via-[#6B21A8] to-[#1E0938] border border-purple-400/25 p-3 flex items-center justify-around">
        {/* Stylized emerald tote bag matching reference */}
        <div className="relative flex flex-col items-center transform group-hover:-translate-y-1 transition-transform duration-500">
          <div className="w-8 h-4 border-2 border-emerald-200/80 rounded-t-full -mb-1" />
          <div className="w-16 h-20 rounded-lg bg-gradient-to-b from-emerald-500 to-emerald-800 shadow-[0_10px_25px_rgba(0,0,0,0.5)] flex items-center justify-center border border-emerald-300/30">
            <span className="text-[10px] font-bold tracking-widest text-emerald-100 uppercase">Shop</span>
          </div>
        </div>
        {/* Mobile Storefront UI Card */}
        <div className="w-24 h-36 rounded-xl bg-[#0E081A]/95 border border-purple-300/30 p-2 flex flex-col justify-between shadow-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500">
          <div className="h-14 rounded-lg bg-gradient-to-tr from-[#A020F0]/40 to-pink-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-200" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-14 rounded bg-white/80" />
            <div className="h-1.5 w-10 rounded bg-purple-300/50" />
          </div>
          <div className="w-full py-1 rounded-md bg-gradient-to-r from-[#A020F0] to-[#C45BFF] text-center text-[8px] font-bold text-white">
            Add to Bag
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#0A0818] via-[#151130] to-[#08050F] border border-purple-500/25 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[10px] font-semibold text-purple-200">Analytics Overview</span>
        </div>
        <span className="text-[9px] px-2 py-0.5 rounded bg-purple-500/20 text-[#C45BFF] border border-purple-400/30">
          +28.4%
        </span>
      </div>
      {/* Mini Bar & Line Chart */}
      <div className="grid grid-cols-3 gap-2 my-1">
        <div className="rounded-lg bg-white/[0.04] border border-purple-400/15 p-1.5">
          <div className="text-[8px] text-purple-300/70">Users</div>
          <div className="text-xs font-bold text-white">24.8k</div>
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-purple-400/15 p-1.5">
          <div className="text-[8px] text-purple-300/70">Revenue</div>
          <div className="text-xs font-bold text-[#C45BFF]">$48.2k</div>
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-purple-400/15 p-1.5">
          <div className="text-[8px] text-purple-300/70">Uptime</div>
          <div className="text-xs font-bold text-cyan-300">99.9%</div>
        </div>
      </div>
      <div className="h-14 w-full rounded-lg bg-[#0D091F] border border-purple-500/20 px-2 pt-2 flex items-end gap-1.5">
        {[38, 62, 48, 82, 68, 95, 76, 100, 84, 92].map((h, idx) => (
          <div
            key={idx}
            style={{ height: `${h}%` }}
            className="flex-1 rounded-t bg-gradient-to-t from-[#3B82F6] via-[#A020F0] to-[#C45BFF] opacity-90 group-hover:opacity-100 transition-all"
          />
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   SKILL BADGE ICON HELPER
   ============================================================================ */
const SkillIcon = ({ type }) => {
  const cls = 'w-5 h-5';
  switch (type) {
    case 'react':
      return (
        <svg viewBox="-11.5 -10.2 23 20.4" className={cls} fill="none" stroke="#61DAFB" strokeWidth="1">
          <circle r="2" fill="#61DAFB" stroke="none" />
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <circle cx="12" cy="12" r="11" stroke="#fff" strokeWidth="1.4" />
          <path d="M8.5 7.5V16.5M8.5 7.5L16 17M15.5 7.5V12" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={cls}>
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path d="M6 11.5H13M9.5 11.5V19" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M19 12.4C18.5 11.7 17.7 11.4 16.9 11.4C15.8 11.4 15 12 15 12.9C15 14.9 19.2 14 19.2 16.7C19.2 18 18.2 18.8 16.9 18.8C15.9 18.8 15 18.4 14.5 17.6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 54 33" className={cls} fill="#38BDF8">
          <path d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.05.51 3.52 2 5.14 3.64C30.75 13.1 33.8 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.05-.51-3.52-2-5.14-3.64C36.25 3.1 33.2 0 27 0ZM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.05.51 3.52 2 5.14 3.64 2.66 2.7 5.71 5.8 12.41 5.8 7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.05-.51-3.52-2-5.14-3.64-2.66-2.7-5.71-5.8-12.41-5.8Z" />
        </svg>
      );
    case 'uiux':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="#E0A3FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8 13.5L12.5 7L16 13.5L12 16.5Z" />
          <circle cx="12.5" cy="7" r="1" fill="#E0A3FF" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 36" className="w-4 h-5">
          <path d="M6 36a6 6 0 0 0 6-6v-6H6a6 6 0 0 0 0 12Z" fill="#0ACF83" />
          <path d="M0 18a6 6 0 0 1 6-6h6v12H6a6 6 0 0 1-6-6Z" fill="#A259FF" />
          <path d="M0 6a6 6 0 0 1 6-6h6v12H6A6 6 0 0 1 0 6Z" fill="#F24E1E" />
          <path d="M12 0h6a6 6 0 0 1 0 12h-6V0Z" fill="#FF7262" />
          <path d="M24 18a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" fill="#1ABCFE" />
        </svg>
      );
    case 'git':
      return <Github className={`${cls} text-white`} />;
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="#818CF8" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
          <path d="M12 12L21 7M12 12L3 7M12 12V22" />
        </svg>
      );
  }
};

const SocialIcon = ({ name }) => {
  switch (name) {
    case 'github':
      return <Github className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'youtube':
      return <Youtube className="w-4 h-4" />;
    default:
      return <Twitter className="w-4 h-4" />;
  }
};

/* ============================================================================
   MAIN PORTFOLIO APPLICATION
   ============================================================================ */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCertIndex, setActiveCertIndex] = useState(0);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state with honest validation and demo status
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState(null); // { type: 'demo' | 'error', text: string }

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    ...(SITE_CONFIG.certificates.length ? [{ id: 'certificate', label: 'Certificate' }] : []),
    { id: 'contact', label: 'Contact' },
  ];

  // Scroll-spy for active navbar underline
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.about.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'Please add a short subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please write a message of at least 10 characters.';
    }
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    if (!SITE_CONFIG.about.email) {
      setFormStatus({ type: 'error', text: 'The portfolio owner has not added a contact email yet. Please use a linked social profile instead.' });
      return;
    }

    // Transparent notice since static portfolio sites do not include a live mail server by default
    setFormStatus({
      type: 'demo',
      text: `Your message is validated and ready! Because this portfolio runs as a static frontend without a connected backend email API, click "Open in Email App" below to send directly to ${SITE_CONFIG.about.email}.`,
    });
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi ${SITE_CONFIG.name},\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${SITE_CONFIG.about.email}?subject=${subject}&body=${body}`;
  };

  const currentCertificate = SITE_CONFIG.certificates[activeCertIndex] || SITE_CONFIG.certificates[0] || null;

  return (
    <div className="min-h-screen bg-[#08050F] text-white relative overflow-x-hidden">
      {/* Ambient Cosmic Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 right-[10%] w-[520px] h-[520px] rounded-full bg-[#A020F0]/20 blur-[140px]" />
        <div className="absolute top-[38%] -left-36 w-[440px] h-[440px] rounded-full bg-[#7B1FA2]/15 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[460px] h-[460px] rounded-full bg-[#C45BFF]/15 blur-[140px]" />
      </div>

      {/* =====================================================================
          1. STICKY NAVIGATION BAR
         ===================================================================== */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#08050F]/80 border-b border-purple-500/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          {/* Butterfly Brand Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Aynara Home"
          >
            <ButterflyIcon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-serif text-xl font-bold tracking-wide text-white group-hover:text-[#E0A3FF] transition-colors">
              {SITE_CONFIG.name}
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-purple-200/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#A020F0] to-[#C45BFF] shadow-[0_0_10px_#C45BFF] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Let's Talk CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white border border-[#C45BFF]/60 bg-[#A020F0]/15 hover:bg-[#A020F0]/35 shadow-[0_0_20px_rgba(160,32,240,0.3)] hover:shadow-[0_0_28px_rgba(196,91,255,0.6)] transition-all duration-300"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4 text-[#C45BFF]" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl border border-purple-500/30 bg-white/[0.03] text-purple-100 hover:bg-purple-500/20"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D0818]/95 backdrop-blur-2xl border-b border-purple-500/25 px-6 py-5 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#A020F0]/25 text-white border border-[#C45BFF]/40'
                    : 'text-purple-200/80 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#A020F0] to-[#C45BFF] text-white shadow-[0_0_22px_rgba(160,32,240,0.5)]"
            >
              Let&apos;s Talk <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SECTION
         ===================================================================== */}
      <section id="home" className="relative z-10 overflow-hidden pt-10 pb-12 md:pt-16 md:pb-16 min-h-[560px] lg:min-h-[640px] flex flex-col justify-center">
        {/* Full-width hero background (artwork already includes the character, butterflies & glow) */}
        <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
          <img
            src={SITE_CONFIG.heroBackground}
            alt=""
            className="w-full h-full object-cover object-[78%_center] lg:object-right"
          />
          {/* Left fade keeps the text readable over the artwork */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08050F]/95 via-[#08050F]/75 to-[#08050F]/20 lg:from-[#08050F] lg:via-[#08050F]/35 lg:to-transparent" />
          {/* Bottom fade blends the hero into the next section */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08050F] to-transparent" />
        </div>

        <div className="max-w-6xl w-full mx-auto px-5 sm:px-8">
          {/* Left Column: Intro, Name, Title, CTAs & Socials */}
          <div className="lg:max-w-[50%] space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-purple-400/25 backdrop-blur-md text-sm text-purple-100 shadow-[0_0_20px_rgba(160,32,240,0.2)]">
              <span>{SITE_CONFIG.greeting}</span>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(160,32,240,0.35)]">
                {SITE_CONFIG.name}
              </h1>
              <HandDrawnHeart className="w-11 h-11 sm:w-14 sm:h-14 animate-pulse-glow" />
            </div>

            <h2 className="text-xl sm:text-2xl md:text-[26px] font-semibold tracking-tight text-white">
              {SITE_CONFIG.titlePrefix}{' '}
              <span className="bg-gradient-to-r from-[#C45BFF] via-[#D98BFF] to-[#A020F0] bg-clip-text text-transparent">
                {SITE_CONFIG.titleHighlight}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-purple-100/75 max-w-lg leading-relaxed">
              {SITE_CONFIG.heroDescription}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#A020F0] to-[#C45BFF] hover:brightness-110 shadow-[0_0_28px_rgba(160,32,240,0.65)] hover:shadow-[0_0_38px_rgba(196,91,255,0.9)] transition-all duration-300"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-purple-100 bg-white/[0.03] border border-purple-400/35 hover:border-[#C45BFF] hover:bg-[#A020F0]/15 transition-all duration-300"
              >
                <Download className="w-4 h-4 text-[#C45BFF]" />
                Download CV
              </button>
            </div>

            {/* Social Media Badges */}
            <div className="flex items-center gap-3.5 pt-2">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-purple-400/25 text-purple-100 hover:text-white hover:border-[#C45BFF] hover:bg-[#A020F0]/25 hover:shadow-[0_0_18px_rgba(196,91,255,0.6)] transition-all duration-300"
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="w-8 h-12 rounded-full border border-purple-400/40 bg-white/[0.02] flex flex-col items-center justify-center gap-1 text-[#C45BFF] hover:border-[#C45BFF] hover:shadow-[0_0_15px_rgba(196,91,255,0.5)] transition-all"
          >
            <span className="w-1.5 h-2.5 rounded-full bg-[#C45BFF] animate-bounce" />
          </button>
        </div>
      </section>

      <SectionWaveDivider />

      {/* =====================================================================
          3. ABOUT ME SECTION
         ===================================================================== */}
      <section id="about" className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Glowing Purple-Framed Twilight Window Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#C45BFF] via-[#A020F0]/50 to-[#3B0B6E] shadow-[0_0_45px_rgba(160,32,240,0.4)]">
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[#0D071A]">
                <img
                  src={SITE_CONFIG.aboutImage}
                  alt="Aynara looking out at a purple twilight skyline"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08050F]/60 via-transparent to-transparent" />
              </div>
            </div>
            <SparkleStar className="w-6 h-6 text-[#E0A3FF] absolute -top-3 -left-3 animate-pulse" />
            <SparkleStar className="w-5 h-5 text-[#C45BFF] absolute -bottom-3 -right-3 animate-pulse" />
          </div>

          {/* Right Column: Personal Introduction, Details, Fun Fact & Expandable Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">About Me</h2>
              <div className="h-[2px] w-24 bg-gradient-to-r from-[#C45BFF] to-transparent rounded-full" />
            </div>

            <p className="text-purple-100/80 text-base sm:text-lg leading-relaxed">
              {SITE_CONFIG.about.shortBio}
            </p>

            {showMoreAbout && (
              <p className="text-purple-200/75 text-sm sm:text-base leading-relaxed p-4 rounded-2xl bg-white/[0.03] border border-purple-400/20">
                {SITE_CONFIG.about.extendedBio}
              </p>
            )}

            {/* Personal Details */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3 text-sm sm:text-base text-purple-100/90">
                <span className="w-8 h-8 rounded-lg bg-[#A020F0]/20 border border-[#C45BFF]/30 flex items-center justify-center text-[#C45BFF]">
                  <User className="w-4 h-4" />
                </span>
                <span>
                  <strong className="text-white font-semibold">Name:</strong> {SITE_CONFIG.name}
                </span>
              </div>

              {SITE_CONFIG.about.location && (
                <div className="flex items-center gap-3 text-sm sm:text-base text-purple-100/90">
                <span className="w-8 h-8 rounded-lg bg-[#A020F0]/20 border border-[#C45BFF]/30 flex items-center justify-center text-[#C45BFF]">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>
                  <strong className="text-white font-semibold">Location:</strong>{' '}
                  {SITE_CONFIG.about.location}
                </span>
              </div>
              )}

              {SITE_CONFIG.about.email && (
                <div className="flex items-center gap-3 text-sm sm:text-base text-purple-100/90">
                <span className="w-8 h-8 rounded-lg bg-[#A020F0]/20 border border-[#C45BFF]/30 flex items-center justify-center text-[#C45BFF]">
                  <Mail className="w-4 h-4" />
                </span>
                <span>
                  <strong className="text-white font-semibold">Email:</strong>{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.about.email}`}
                    className="text-purple-200 hover:text-[#C45BFF] underline decoration-purple-500/40 underline-offset-4 transition-colors"
                  >
                    {SITE_CONFIG.about.email}
                  </a>
                </span>
              </div>
              )}
            </div>

            {/* Fun Fact Badge */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#A020F0]/15 via-[#C45BFF]/10 to-transparent border border-purple-400/25 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#C45BFF] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-purple-100/85">
                <span className="font-semibold text-white">Fun Fact: </span>
                {SITE_CONFIG.about.funFact}
              </p>
            </div>

            <div className="pt-1">
              <button
                onClick={() => setShowMoreAbout(!showMoreAbout)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#A020F0] to-[#C45BFF] shadow-[0_0_24px_rgba(160,32,240,0.5)] hover:shadow-[0_0_32px_rgba(196,91,255,0.8)] transition-all duration-300"
              >
                {showMoreAbout ? 'Show Less' : 'More About Me'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SKILLS SECTION
         ===================================================================== */}
      <section id="skills" className="relative z-10 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Centered Decorative Title */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C45BFF]" />
            <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-center">
              My Skills
            </h2>
            <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
            <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C45BFF]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left/Center Skill Pill Grid */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {SITE_CONFIG.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex items-center gap-2.5 px-3.5 py-3 rounded-full bg-[#110A21]/90 border border-purple-500/25 hover:border-[#C45BFF] hover:bg-[#1B0F33] shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_22px_rgba(196,91,255,0.35)] transition-all duration-300"
                >
                  <span className="w-8 h-8 rounded-full bg-white/[0.05] border border-purple-400/25 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <SkillIcon type={skill.icon} />
                  </span>
                  <span className="text-sm font-medium text-purple-50 whitespace-nowrap">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Right Glowing Butterfly Laptop Illustration */}
            <div className="lg:col-span-3">
              <GlowingLaptopIllustration />
            </div>
          </div>
        </div>
      </section>

      <SectionWaveDivider flip />

      {/* =====================================================================
          5. PROJECTS SECTION (Exactly 3 Featured Projects)
         ===================================================================== */}
      <section id="projects" className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 space-y-2">
            <div className="flex items-center justify-center gap-3">
              <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">My Projects</h2>
              <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
            </div>
            <p className="text-sm sm:text-base text-purple-200/70">
              A collection of my recent work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SITE_CONFIG.projects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-3xl bg-[#100920]/90 border border-purple-500/25 hover:border-[#C45BFF]/80 p-5 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.5)] hover:shadow-[0_0_35px_rgba(160,32,240,0.35)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <ProjectPreviewArtwork theme={project.previewTheme} />

                  <div className="flex items-start justify-between gap-2 mt-5">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#E0A3FF] transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-purple-300/70 group-hover:text-[#C45BFF] shrink-0 mt-1 transition-colors" />
                  </div>

                  <p className="text-sm text-purple-100/70 mt-2 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#A020F0]/15 text-purple-200 border border-purple-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-purple-500/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C45BFF] group-hover:text-white transition-colors">
                    View Project
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CERTIFICATE SHOWCASE SECTION
         ===================================================================== */}
      {SITE_CONFIG.certificates.length > 0 && <section id="certificate" className="relative z-10 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 space-y-2">
            <div className="flex items-center justify-center gap-3">
              <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                My Certificate
              </h2>
              <SparkleStar className="w-4 h-4 text-[#C45BFF]" />
            </div>
            <p className="text-sm sm:text-base text-purple-200/70">
              Proof of my skills and dedication
            </p>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-[#140B29]/95 via-[#0E071D]/95 to-[#170A2E]/95 border border-purple-500/30 p-6 sm:p-10 shadow-[0_0_50px_rgba(160,32,240,0.2)]">
            <ButterflyIcon className="w-8 h-8 absolute -top-4 right-8 animate-float-slow pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Clickable Ornate Certificate Preview Card */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="group relative w-full text-left rounded-2xl overflow-hidden border-2 border-amber-400/50 bg-gradient-to-br from-[#230918] via-[#13061A] to-[#2B0A1E] p-6 shadow-[0_0_35px_rgba(160,32,240,0.35)] hover:shadow-[0_0_45px_rgba(196,91,255,0.65)] hover:scale-[1.02] transition-all duration-300"
                  aria-label="Open full certificate preview"
                >
                  {currentCertificate.imageUrl ? (
                    <img
                      src={currentCertificate.imageUrl}
                      alt={currentCertificate.title}
                      className="w-full h-56 object-cover rounded-xl"
                    />
                  ) : (
                    <div className="relative border border-amber-300/35 rounded-xl p-5 text-center space-y-2.5 bg-black/30">
                      <div className="text-[10px] tracking-[0.25em] uppercase text-amber-300/80">
                        {currentCertificate.issuer}
                      </div>
                      <div className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-amber-100 uppercase">
                        {currentCertificate.title}
                      </div>
                      <div className="text-xs text-purple-200/80">Awarded to</div>
                      <div className="font-serif text-lg font-semibold text-[#E0A3FF]">
                        {SITE_CONFIG.name}
                      </div>
                      <p className="text-[11px] text-purple-100/70 max-w-xs mx-auto">
                        {currentCertificate.subtitle}
                      </p>
                      <div className="pt-2 flex items-center justify-between text-[10px] text-amber-200/75 border-t border-amber-400/20">
                        <span>{currentCertificate.completionDate}</span>
                        <span className="inline-flex items-center gap-1 text-[#C45BFF] font-semibold">
                          Click to Enlarge <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              </div>

              {/* Certificate Metadata & View Button */}
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A020F0]/20 border border-[#C45BFF]/35 text-xs font-medium text-[#E0A3FF]">
                  <Award className="w-3.5 h-3.5" />
                  Verified Credential • {currentCertificate.credentialId}
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {currentCertificate.subtitle}
                </h3>

                <p className="text-sm sm:text-base text-purple-100/80 leading-relaxed">
                  {currentCertificate.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-purple-100/85">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#C45BFF]" />
                    <span>{currentCertificate.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C45BFF]" />
                    <span>{currentCertificate.completionDate}</span>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setCertModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#A020F0] to-[#C45BFF] shadow-[0_0_25px_rgba(160,32,240,0.55)] hover:shadow-[0_0_35px_rgba(196,91,255,0.85)] transition-all duration-300"
                  >
                    View Certificate
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {SITE_CONFIG.certificates.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setActiveCertIndex(
                            (prev) =>
                              (prev - 1 + SITE_CONFIG.certificates.length) %
                              SITE_CONFIG.certificates.length
                          )
                        }
                        className="p-2.5 rounded-full border border-purple-400/30 hover:border-[#C45BFF] text-purple-100"
                        aria-label="Previous Certificate"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setActiveCertIndex((prev) => (prev + 1) % SITE_CONFIG.certificates.length)
                        }
                        className="p-2.5 rounded-full border border-purple-400/30 hover:border-[#C45BFF] text-purple-100"
                        aria-label="Next Certificate"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>}

      <SectionWaveDivider />

      {/* =====================================================================
          7. CONTACT SECTION ("Let's work together!")
         ===================================================================== */}
      <section id="contact" className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Let&apos;s work together!
            </h2>
            <p className="text-sm sm:text-base text-purple-200/75 max-w-xl mx-auto">
              Have a project in mind, a collaboration idea, or just want to say hello? Feel free to
              reach out.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Cards + Socials */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Card with One-Click Copy */}
              {SITE_CONFIG.about.email && <div className="p-5 rounded-2xl bg-[#100920]/90 border border-purple-500/25 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#A020F0]/20 border border-[#C45BFF]/35 flex items-center justify-center text-[#C45BFF]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{SITE_CONFIG.about.email}</div>
                    <div className="text-xs text-purple-200/65">Drop me an email anytime</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#A020F0]/25 border border-purple-400/25 text-purple-100 transition-colors"
                  title="Copy Email"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>}

              {/* Location Card */}
              {SITE_CONFIG.about.location && (
                <div className="p-5 rounded-2xl bg-[#100920]/90 border border-purple-500/25 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#A020F0]/20 border border-[#C45BFF]/35 flex items-center justify-center text-[#C45BFF]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{SITE_CONFIG.about.location}</div>
                  <div className="text-xs text-purple-200/65">Where I&apos;m based</div>
                </div>
              </div>
              )}

              {/* Cosmic Invitation Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#160B2E] to-[#0D071A] border border-purple-500/30 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#A020F0]/20 border border-[#C45BFF]/40 flex items-center justify-center text-[#C45BFF] shadow-[0_0_20px_rgba(196,91,255,0.4)]">
                  <Send className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-purple-100">
                  Let&apos;s create something amazing together. 💜
                </p>
                <div className="flex items-center justify-center gap-3 pt-1">
                  {SITE_CONFIG.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.04] border border-purple-400/25 text-purple-100 hover:border-[#C45BFF] hover:text-white transition-all"
                    >
                      <SocialIcon name={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Validated Contact Form */}
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#100920]/90 border border-purple-500/25 space-y-5 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-purple-200/80 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#08050F] border border-purple-500/30 focus:border-[#C45BFF] focus:outline-none text-sm text-white placeholder-purple-300/35"
                  />
                  {formErrors.name && (
                    <p className="text-xs text-rose-400 mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-purple-200/80 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#08050F] border border-purple-500/30 focus:border-[#C45BFF] focus:outline-none text-sm text-white placeholder-purple-300/35"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-rose-400 mt-1">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-200/80 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project inquiry, collaboration, or greeting"
                  className="w-full px-4 py-3 rounded-xl bg-[#08050F] border border-purple-500/30 focus:border-[#C45BFF] focus:outline-none text-sm text-white placeholder-purple-300/35"
                />
                {formErrors.subject && (
                  <p className="text-xs text-rose-400 mt-1">{formErrors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-200/80 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-[#08050F] border border-purple-500/30 focus:border-[#C45BFF] focus:outline-none text-sm text-white placeholder-purple-300/35 resize-none"
                />
                {formErrors.message && (
                  <p className="text-xs text-rose-400 mt-1">{formErrors.message}</p>
                )}
              </div>

              {formStatus && (
                <div
                  className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2.5 ${
                    formStatus.type === 'error'
                      ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                      : 'bg-[#A020F0]/15 border-[#C45BFF]/45 text-purple-100'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {formStatus.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#C45BFF] shrink-0 mt-0.5" />
                    )}
                    <span>{formStatus.text}</span>
                  </div>
                  {formStatus.type === 'demo' && (
                    <a
                      href={buildMailtoLink()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#A020F0] text-white hover:bg-[#C45BFF] transition-colors"
                    >
                      Open in Email App <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#A020F0] to-[#C45BFF] shadow-[0_0_26px_rgba(160,32,240,0.55)] hover:shadow-[0_0_36px_rgba(196,91,255,0.85)] transition-all duration-300"
              >
                Send Message
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FOOTER
         ===================================================================== */}
      <footer className="relative z-10 border-t border-purple-500/20 bg-[#06030B] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ButterflyIcon className="w-7 h-7" />
            <span className="font-serif text-lg font-bold text-white">{SITE_CONFIG.name}</span>
          </div>

          <div className="text-xs sm:text-sm font-medium tracking-widest text-[#C45BFF]">
            Dream &nbsp;•&nbsp; Build &nbsp;•&nbsp; Inspire
          </div>

          <div className="flex items-center gap-3">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.04] border border-purple-400/25 text-purple-100 hover:border-[#C45BFF] hover:text-white transition-all"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-5 pt-4 border-t border-white/5 text-center text-xs text-purple-300/50">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </footer>

      {/* =====================================================================
          MODALS: PROJECT DETAILS, CERTIFICATE LIGHTBOX & CV PREVIEW
         ===================================================================== */}

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-w-xl w-full rounded-3xl bg-[#110922] border border-[#C45BFF]/45 p-6 sm:p-8 space-y-5 shadow-[0_0_50px_rgba(160,32,240,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-white">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-purple-500/20 text-purple-200"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ProjectPreviewArtwork theme={selectedProject.previewTheme} />

            <p className="text-sm text-purple-100/80 leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C45BFF] mb-2">
                Key Highlights
              </h4>
              <ul className="space-y-1.5 text-sm text-purple-100/85">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <SparkleStar className="w-3.5 h-3.5 text-[#C45BFF] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#A020F0]/20 text-purple-100 border border-purple-400/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {selectedProject.liveUrl && <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#A020F0] to-[#C45BFF] text-white"
              >
                Live Demo <ExternalLink className="w-4 h-4" />
              </a>}
              {selectedProject.repoUrl && <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-purple-400/35 text-purple-100 hover:bg-white/5"
              >
                Source Code <Github className="w-4 h-4" />
              </a>}
            </div>
          </div>
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {certModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setCertModalOpen(false)}
        >
          <div
            id="printable-modal"
            className="max-w-2xl w-full rounded-3xl bg-[#110922] border-2 border-amber-400/50 p-6 sm:p-10 space-y-6 shadow-[0_0_60px_rgba(160,32,240,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                Official Credential Preview
              </span>
              <button
                onClick={() => setCertModalOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-purple-500/20 text-purple-200"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {currentCertificate.imageUrl ? (
              <img
                src={currentCertificate.imageUrl}
                alt={currentCertificate.title}
                className="w-full rounded-2xl border border-amber-300/30"
              />
            ) : (
              <div className="rounded-2xl border-2 border-amber-400/45 bg-gradient-to-br from-[#230918] via-[#13061A] to-[#2B0A1E] p-8 text-center space-y-4">
                <ButterflyIcon className="w-10 h-10 mx-auto" />
                <div className="text-xs tracking-[0.28em] uppercase text-amber-300/85">
                  {currentCertificate.issuer}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100 uppercase">
                  {currentCertificate.title}
                </h3>
                <p className="text-sm text-purple-200/80">This certificate is proudly presented to</p>
                <div className="font-serif text-3xl font-bold text-[#E0A3FF]">
                  {SITE_CONFIG.name}
                </div>
                <p className="text-sm text-purple-100/80 max-w-md mx-auto">
                  {currentCertificate.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {currentCertificate.skillsValidated.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs bg-amber-400/10 border border-amber-300/30 text-amber-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-amber-400/20 flex items-center justify-between text-xs text-amber-200/80">
                  <span>Issued: {currentCertificate.completionDate}</span>
                  <span>ID: {currentCertificate.credentialId}</span>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#A020F0] to-[#C45BFF] text-white"
              >
                <Printer className="w-4 h-4" /> Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive CV Preview & Print/PDF Modal */}
      {cvModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            id="printable-modal"
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#110922] border border-[#C45BFF]/45 p-6 sm:p-8 space-y-6 shadow-[0_0_60px_rgba(160,32,240,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-purple-500/20 pb-4">
              <div>
                <h3 className="font-serif text-3xl font-bold text-white">{SITE_CONFIG.name}</h3>
                <p className="text-sm text-[#C45BFF] font-medium">
                  {SITE_CONFIG.titlePrefix} {SITE_CONFIG.titleHighlight}
                </p>
                <p className="text-xs text-purple-200/70 mt-1">
                  {[SITE_CONFIG.about.location, SITE_CONFIG.about.email].filter(Boolean).join(' • ')}
                </p>
              </div>
              <button
                onClick={() => setCvModalOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-purple-500/20 text-purple-200"
                aria-label="Close CV modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-purple-100/85">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C45BFF] mb-1">
                  Profile Summary
                </h4>
                <p className="leading-relaxed">{SITE_CONFIG.about.extendedBio}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C45BFF] mb-2">
                  Core Technical & Design Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.skills.map((s) => (
                    <span
                      key={s.name}
                      className="px-3 py-1 rounded-full text-xs bg-[#A020F0]/20 border border-purple-400/25 text-purple-100"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C45BFF] mb-2">
                  Featured Projects
                </h4>
                <div className="space-y-2.5">
                  {SITE_CONFIG.projects.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-white/[0.03] border border-purple-500/20"
                    >
                      <div className="font-semibold text-white">{p.title}</div>
                      <div className="text-xs text-purple-200/75 mt-0.5">{p.fullDescription}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-purple-500/20">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#A020F0] to-[#C45BFF] text-white shadow-[0_0_20px_rgba(160,32,240,0.5)]"
              >
                <Printer className="w-4 h-4" /> Save / Print CV as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
