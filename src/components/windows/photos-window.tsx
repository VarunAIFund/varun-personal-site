'use client';

import { useState } from 'react';

type Category = 'All' | 'AI' | 'Web' | 'ML';

const projects: {
  name: string;
  period: string;
  color: string;
  category: Category[];
  description: string;
  stack: string[];
  link?: string;
}[] = [
  {
    name: 'UltraLink',
    period: 'Jul 2025 – Present',
    color: '#7C3AED',
    category: ['AI'],
    description: 'RAG-based natural-language candidate search over ~200K profiles. Two-stage LLM pipeline with reranking and fit rationales.',
    stack: ['Python', 'OpenAI', 'Supabase', 'LangChain'],
  },
  {
    name: 'Buildathon Website',
    period: 'Jul 2025',
    color: '#059669',
    category: ['Web'],
    description: "Full website for AI Fund's Buildathon. All layout and UX decisions made independently. Includes HR dashboard for applicant management.",
    stack: ['React', 'Tailwind', 'Supabase'],
    link: 'https://buildathon.ai',
  },
  {
    name: 'AI Dev Conference',
    period: 'Sep 2025 – Present',
    color: '#7C3AED',
    category: ['Web', 'AI'],
    description: 'Maintained ai-dev.deeplearning.ai. Refactored from v0 to Next.js + React. Cut page weight from 19 MB to 3 MB.',
    stack: ['Next.js', 'Supabase', 'Google Sheets API'],
    link: 'https://ai-dev.deeplearning.ai',
  },
  {
    name: 'Healthcare Chatbot',
    period: 'May 2025',
    color: '#0EA5E9',
    category: ['AI', 'Web'],
    description: 'Chatbot matching patients with therapists using OpenAI function calling. Google Calendar integration for scheduling.',
    stack: ['React', 'OpenAI', 'Supabase', 'Google Calendar'],
  },
  {
    name: 'MediMinder',
    period: '2025',
    color: '#E11D48',
    category: ['AI', 'Web'],
    description: 'Full-stack AI medication management app for elderly users. Tracking, reminders, and management tools for complex schedules.',
    stack: ['Full-stack', 'AI'],
  },
  {
    name: 'Playlist Continuation',
    period: 'Dec 2024',
    color: '#D97706',
    category: ['ML', 'AI'],
    description: 'Spotify Million Playlist Dataset Challenge. Word2Vec title recommender + Autoencoder + CNN + FAISS retrieval pipeline.',
    stack: ['Python', 'Word2Vec', 'FAISS', 'TensorFlow'],
  },
];

const categories: Category[] = ['All', 'AI', 'Web', 'ML'];

export function PhotosWindowContent() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeCategory));

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Toolbar */}
      <div
        className="flex items-center gap-1.5 px-4 py-2.5 shrink-0"
        style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', background: 'rgba(245,245,247,0.98)' }}
      >
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-3 py-1 rounded-full text-xs font-semibold transition-all"
            style={{
              background: activeCategory === cat ? '#1C1C1E' : 'rgba(0,0,0,0.06)',
              color: activeCategory === cat ? '#FFFFFF' : '#3A3A3C',
            }}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto text-xs" style={{ color: '#8A8A8E' }}>
          {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      <div
        className="flex-1 overflow-y-auto p-1"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, alignContent: 'start' }}
      >
        {filtered.map((p, i) => (
          <div
            key={i}
            className="relative group rounded overflow-hidden"
            style={{ aspectRatio: '1', background: '#F2F2F7' }}
          >
            {/* Color fill */}
            <div className="absolute inset-0 opacity-10" style={{ background: p.color }} />

            {/* Top stripe */}
            <div className="absolute top-0 left-0 right-0 h-1" style={{ background: p.color }} />

            {/* Content */}
            <div className="absolute inset-0 p-2 flex flex-col justify-end">
              <p className="text-xs font-semibold leading-tight" style={{ color: '#1C1C1E' }}>{p.name}</p>
              <p className="text-[10px] mt-0.5" style={{ color: '#8A8A8E' }}>{p.period}</p>
              <div className="flex flex-wrap gap-0.5 mt-1">
                {p.stack.slice(0, 2).map(s => (
                  <span key={s} className="text-[9px] px-1 py-0.5 rounded"
                        style={{ background: `${p.color}20`, color: p.color }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex flex-col justify-center items-center px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: `${p.color}E8` }}
            >
              <p className="text-white text-xs font-bold mb-1 leading-tight">{p.name}</p>
              <p className="text-white/80 text-[10px] leading-tight">{p.description}</p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                   className="mt-2 text-white text-[10px] underline underline-offset-2"
                   onClick={e => e.stopPropagation()}>
                  Visit →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
