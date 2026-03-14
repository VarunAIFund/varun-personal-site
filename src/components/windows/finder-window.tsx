'use client';

import { useState } from 'react';

type Section = 'about' | 'education' | 'contact';

const sidebarItems: { id: Section; label: string; icon: JSX.Element }[] = [
  {
    id: 'about',
    label: 'About',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
      </svg>
    ),
  },
  {
    id: 'education',
    label: 'Education',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

function AboutPane() {
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center gap-3 pb-3" style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-white shrink-0"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
        >
          VS
        </div>
        <div>
          <h2 className="text-base font-semibold" style={{ color: '#1C1C1E', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
            Varun Sharma
          </h2>
          <p className="text-xs" style={{ color: '#3478F6' }}>Software Engineer &amp; AI Builder</p>
          <p className="text-xs mt-0.5" style={{ color: '#8A8A8E' }}>Milpitas, CA · U.S. Citizen</p>
        </div>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: '#3A3A3C', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
        Third-year at UC San Diego with senior standing, on track to graduate December 2026.
        Building AI systems end-to-end — from data pipelines and LLM workflows to full-stack
        products that ship to real users. Working 20 hrs/week for DeepLearning.AI and AI Fund
        simultaneously while in school.
      </p>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Status', value: 'Open to Work' },
          { label: 'Availability', value: 'Summer 2026' },
          { label: 'Location', value: 'Milpitas, CA' },
          { label: 'Graduation', value: 'Dec 2026' },
        ].map(item => (
          <div key={item.label} className="rounded-lg p-2.5" style={{ background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="text-xs" style={{ color: '#8A8A8E' }}>{item.label}</div>
            <div className="text-xs font-semibold mt-0.5" style={{ color: '#1C1C1E' }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-1">
        <a href="mailto:vas001@ucsd.edu"
           className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
           style={{ background: '#3478F6' }}>
          Email Me
        </a>
        <a href="https://github.com/varunsharma" target="_blank" rel="noopener noreferrer"
           className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
           style={{ background: 'rgba(0,0,0,0.06)', color: '#1C1C1E', border: '1px solid rgba(0,0,0,0.1)' }}>
          GitHub
        </a>
        <a href="https://linkedin.com/in/varun-sharma" target="_blank" rel="noopener noreferrer"
           className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
           style={{ background: 'rgba(0,0,0,0.06)', color: '#1C1C1E', border: '1px solid rgba(0,0,0,0.1)' }}>
          LinkedIn
        </a>
      </div>
    </div>
  );
}

function EducationPane() {
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
             style={{ background: '#003A70' }}>
          <span className="text-white font-bold text-xs">UC</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: '#1C1C1E' }}>University of California, San Diego</h3>
          <p className="text-xs" style={{ color: '#3478F6' }}>B.S. Mathematics &amp; Computer Science</p>
          <p className="text-xs mt-0.5" style={{ color: '#8A8A8E' }}>Minor: Cognitive Science · La Jolla, CA</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'GPA', value: '3.9 / 4.0' },
          { label: 'Standing', value: 'Senior (3rd yr)' },
          { label: 'Grad', value: 'Dec 2026' },
        ].map(item => (
          <div key={item.label} className="rounded-lg p-2.5 text-center" style={{ background: 'rgba(52,120,246,0.07)', border: '1px solid rgba(52,120,246,0.15)' }}>
            <div className="text-xs" style={{ color: '#8A8A8E' }}>{item.label}</div>
            <div className="text-xs font-bold mt-0.5" style={{ color: '#3478F6' }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs font-semibold mb-2" style={{ color: '#8A8A8E' }}>HONORS</p>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.25)' }}>
          <svg className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4940A' }} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span className="text-xs font-medium" style={{ color: '#8A6200' }}>Provost Honors — 2023, 2024, 2025, 2026</span>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold mb-2" style={{ color: '#8A8A8E' }}>RELEVANT COURSEWORK</p>
        <div className="flex flex-wrap gap-1.5">
          {[
            'Data Structures & OOD',
            'Design & Analysis of Algorithms',
            'Database System Principles',
            'Machine Learning',
            'Web Mining & AI Recommender Systems',
            'Computer Organization',
            'Software Tools & Techniques',
          ].map(c => (
            <span key={c} className="px-2 py-0.5 rounded text-xs"
                  style={{ background: 'rgba(0,0,0,0.05)', color: '#3A3A3C', border: '1px solid rgba(0,0,0,0.08)' }}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPane() {
  const contacts = [
    { label: 'Email', value: 'vas001@ucsd.edu', href: 'mailto:vas001@ucsd.edu', color: '#3478F6' },
    { label: 'Phone', value: '(408) 505-2376', href: 'tel:4085052376', color: '#34C759' },
    { label: 'LinkedIn', value: 'linkedin.com/in/varun-sharma', href: 'https://linkedin.com/in/varun-sharma', color: '#0A66C2' },
    { label: 'GitHub', value: 'github.com/varunsharma', href: 'https://github.com/varunsharma', color: '#1C1C1E' },
  ];

  return (
    <div className="p-5 space-y-2">
      {contacts.map(c => (
        <a key={c.label} href={c.href}
           target={c.href.startsWith('http') ? '_blank' : undefined}
           rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
           className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all hover:brightness-95 group"
           style={{ background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.07)' }}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-bold"
               style={{ background: c.color }}>
            {c.label[0]}
          </div>
          <div>
            <div className="text-xs" style={{ color: '#8A8A8E' }}>{c.label}</div>
            <div className="text-xs font-medium group-hover:underline underline-offset-2" style={{ color: '#1C1C1E' }}>{c.value}</div>
          </div>
          <svg className="w-3.5 h-3.5 ml-auto" style={{ color: '#C7C7CC' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      ))}
    </div>
  );
}

export function FinderWindowContent() {
  const [active, setActive] = useState<Section>('about');

  return (
    <div className="flex h-full" style={{ minHeight: 0 }}>
      {/* Sidebar */}
      <div className="shrink-0 flex flex-col py-3"
           style={{ width: 152, background: 'rgba(0,0,0,0.04)', borderRight: '1px solid rgba(0,0,0,0.1)' }}>
        <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#8A8A8E' }}>
          Favorites
        </p>
        {sidebarItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="flex items-center gap-2 px-3 py-1.5 mx-1.5 rounded-md text-left w-[calc(100%-12px)] transition-colors"
            style={{
              background: active === item.id ? '#3478F6' : 'transparent',
              color: active === item.id ? '#FFFFFF' : '#3A3A3C',
            }}
          >
            <span style={{ color: active === item.id ? '#FFFFFF' : '#3478F6' }}>{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Main pane */}
      <div className="flex-1 overflow-y-auto" style={{ background: '#FFFFFF' }}>
        {active === 'about' && <AboutPane />}
        {active === 'education' && <EducationPane />}
        {active === 'contact' && <ContactPane />}
      </div>
    </div>
  );
}
