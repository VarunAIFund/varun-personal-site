'use client';

import { useState } from 'react';

type JobId = 'visa' | 'dlai' | 'aifund' | 'planck' | 'integem' | 'ulab';

const jobs: {
  id: JobId;
  company: string;
  role: string;
  period: string;
  location: string;
  color: string;
  preview: string;
  bullets: string[];
}[] = [
  {
    id: 'visa',
    company: 'Visa',
    role: 'Incoming SWE Intern',
    period: 'Jun – Aug 2026',
    location: 'Austin, TX',
    color: '#1A56DB',
    preview: 'Agentic AI workflows + LLM RAG chatbot...',
    bullets: [
      'Developing agentic AI workflows for internal productivity tooling.',
      'Building an LLM + RAG chatbot for querying the CDISI knowledge base.',
    ],
  },
  {
    id: 'dlai',
    company: 'DeepLearning.AI',
    role: 'Software Engineer Intern',
    period: 'Sep 2025 – Present',
    location: 'Mountain View, CA',
    color: '#7C3AED',
    preview: 'Maintains AI Dev Conference site, cut 19MB → 3MB...',
    bullets: [
      'Maintains and updates the AI Developer Conference website (ai-dev.deeplearning.ai).',
      'Refactored site from a strictly Vercel v0 setup to Next.js + React; used Supabase edge functions and Google Sheets API.',
      'Cut total page transfer from ~19 MB to ~3 MB by compressing assets and removing heavy animations.',
      'Built a backend for sponsor intake processing.',
    ],
  },
  {
    id: 'aifund',
    company: 'AI Fund',
    role: 'AI & TPM Intern',
    period: 'Jul 2025 – Present',
    location: 'Mountain View, CA',
    color: '#059669',
    preview: 'Built UltraLink RAG search over 200K candidates...',
    bullets: [
      'Built UltraLink — a RAG-based natural-language candidate search over ~200K profiles in the ATS.',
      'Designed a two-stage LLM pipeline: compact summaries → reranking → fit rationales.',
      'Collected and enriched LinkedIn profiles using Apify + OpenAI structured outputs into Supabase Postgres.',
      'Built the Buildathon website (buildathon.ai) in React + Tailwind with Supabase backend and HR dashboard.',
      'Enforced strict JSON schema with structured outputs to fix inconsistent LLM outputs.',
      'Added fast retrieval-only mode and used GPT-4o-mini for cost efficiency.',
    ],
  },
  {
    id: 'planck',
    company: 'Planck AI',
    role: 'Data Validation Intern',
    period: 'Mar – Jul 2025',
    location: 'Remote',
    color: '#D97706',
    preview: 'PDF pipelines with PDFPlumber + PaddleOCR...',
    bullets: [
      'Built PDF processing pipelines using PDFPlumber, LayoutParser, and PaddleOCR.',
      'Extracted structured data from diverse multi-layout PDFs for LLM workflows.',
      'Generated annotated visualizations to debug parsing errors and verify extraction quality.',
      'Found and integrated an open-source model specialized in table detection for difficult scanned documents.',
    ],
  },
  {
    id: 'integem',
    company: 'Integem',
    role: 'AI & AR Project Intern',
    period: 'Jun – Sep 2024',
    location: 'Cupertino, CA',
    color: '#E11D48',
    preview: 'Retrained MobileNetV2, +10% accuracy on robot feed...',
    bullets: [
      'Retrained a MobileNetV2 TensorFlow classifier to recognize a cube from a live robot camera feed.',
      'Improved accuracy ~10% via robust data augmentation (lighting, blur, crop, contrast, sensor grain).',
      'Added confidence threshold so the robot only acted on consistently confident predictions.',
      'Trained models on NVIDIA Jetson Nano; built AR game components in Python on Raspberry Pi robots.',
    ],
  },
  {
    id: 'ulab',
    company: 'ULAB Systems',
    role: 'R&D Summer Intern',
    period: 'Jun 2021 – Aug 2022',
    location: 'San Mateo, CA',
    color: '#64748B',
    preview: 'Dental aligner stress analysis, data downsampling...',
    bullets: [
      'Developed Python scripts to analyze material stress-force properties for dental aligner engineering.',
      'Created a script to summarize sensor data sampled every second over 7 days into ~3,000 points.',
      'Replaced a slow manual Excel workflow, enabling the team to process large datasets efficiently.',
    ],
  },
];

export function NotesWindowContent() {
  const [activeId, setActiveId] = useState<JobId>('dlai');
  const activeJob = jobs.find(j => j.id === activeId)!;

  return (
    <div className="flex h-full" style={{ minHeight: 0, fontFamily: 'Georgia, "Times New Roman", serif' }}>
      {/* Notes list sidebar */}
      <div
        className="shrink-0 overflow-y-auto"
        style={{
          width: 210,
          background: '#F5EDD3',
          borderRight: '1px solid #DDD0A8',
        }}
      >
        {jobs.map(job => (
          <button
            key={job.id}
            onClick={() => setActiveId(job.id)}
            className="w-full text-left px-3 py-2.5 transition-colors"
            style={{
              background: activeId === job.id ? '#F5D770' : 'transparent',
              borderBottom: '1px solid rgba(0,0,0,0.07)',
            }}
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: job.color }} />
              <span className="text-xs font-bold" style={{ color: '#3D2B1F', fontFamily: '-apple-system, sans-serif' }}>
                {job.company}
              </span>
            </div>
            <p className="text-xs truncate" style={{ color: '#8A7060' }}>{job.preview}</p>
            <p className="text-xs mt-0.5" style={{ color: '#A08878', fontFamily: '-apple-system, sans-serif', fontSize: '10px' }}>
              {job.period}
            </p>
          </button>
        ))}
      </div>

      {/* Lined paper content area */}
      <div
        className="flex-1 overflow-y-auto px-5 py-4"
        style={{
          background: '#FEF9E7',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E8DDB5 28px)',
          backgroundAttachment: 'local',
        }}
      >
        {/* Note header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: activeJob.color }} />
            <h2 className="text-base font-bold leading-7" style={{ color: '#3D2B1F' }}>
              {activeJob.company}
            </h2>
          </div>
          <p className="text-sm leading-7" style={{ color: activeJob.color, fontFamily: '-apple-system, sans-serif' }}>
            {activeJob.role}
          </p>
          <p className="text-xs leading-7" style={{ color: '#8A7060', fontFamily: '-apple-system, sans-serif' }}>
            {activeJob.period} · {activeJob.location}
          </p>
        </div>

        {/* Bullet points on lined paper */}
        <div className="space-y-0">
          {activeJob.bullets.map((bullet, i) => (
            <div key={i} className="flex gap-2 leading-7" style={{ minHeight: '28px' }}>
              <span className="text-sm shrink-0 mt-px" style={{ color: activeJob.color }}>–</span>
              <p className="text-sm" style={{ color: '#3D2B1F' }}>{bullet}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
