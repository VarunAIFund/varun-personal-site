'use client';

import { useEffect, useState } from 'react';

const PROMPT = 'varun@portfolio:~$';

const terminalLines: { type: 'prompt' | 'output' | 'comment' | 'blank'; text: string }[] = [
  { type: 'prompt', text: 'cat skills.json' },
  { type: 'blank', text: '' },
  { type: 'comment', text: '# ── Languages ─────────────────────────────' },
  { type: 'output', text: '  Python  TypeScript  JavaScript  SQL' },
  { type: 'blank', text: '' },
  { type: 'comment', text: '# ── AI / Machine Learning ──────────────────' },
  { type: 'output', text: '  LLMs              Agentic AI         RAG' },
  { type: 'output', text: '  Prompt Engineering  NLP             Computer Vision' },
  { type: 'output', text: '  Reinforcement Learning              Deep Learning' },
  { type: 'output', text: '  TensorFlow   PyTorch   OpenAI API   Gemini' },
  { type: 'output', text: '  LangChain    Word2Vec  FAISS' },
  { type: 'blank', text: '' },
  { type: 'comment', text: '# ── Web / Full-Stack ───────────────────────' },
  { type: 'output', text: '  React       Next.js     Tailwind CSS' },
  { type: 'output', text: '  Supabase    Vercel       Apify' },
  { type: 'output', text: '  Google Sheets API       Google Calendar API' },
  { type: 'blank', text: '' },
  { type: 'prompt', text: 'echo $HIGHLIGHT' },
  { type: 'output', text: '  End-to-end ownership · Ambiguous environments · Production systems' },
  { type: 'blank', text: '' },
];

const skillColors: Record<string, string> = {
  Python: '#3B82F6',
  TypeScript: '#60A5FA',
  JavaScript: '#FBBF24',
  SQL: '#A78BFA',
  LLMs: '#34D399',
  'Agentic AI': '#34D399',
  RAG: '#34D399',
  'Prompt Engineering': '#6EE7B7',
  NLP: '#6EE7B7',
  'Computer Vision': '#6EE7B7',
  TensorFlow: '#FB923C',
  PyTorch: '#F87171',
  'OpenAI API': '#A3E635',
  Gemini: '#A3E635',
  LangChain: '#A3E635',
  Word2Vec: '#FCD34D',
  FAISS: '#FCD34D',
  React: '#38BDF8',
  'Next.js': '#E2E8F0',
  'Tailwind CSS': '#38BDF8',
  Supabase: '#34D399',
  Vercel: '#E2E8F0',
  Apify: '#A78BFA',
};

function ColorizedLine({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <span>
      {'  '}
      {words.map((word, i) => (
        <span key={i}>
          <span style={{ color: skillColors[word] ?? '#A1A1AA' }}>{word}</span>
          {i < words.length - 1 && (
            <span style={{ color: '#52525B' }}>  </span>
          )}
        </span>
      ))}
    </span>
  );
}

export function TerminalWindowContent() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= terminalLines.length) return;
    const delay = terminalLines[visibleLines].type === 'prompt' ? 120 : 40;
    const timer = setTimeout(() => setVisibleLines(v => v + 1), delay);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <div
      className="p-4 font-mono text-xs"
      style={{
        background: '#000000',
        minHeight: '100%',
        fontFamily: "'SF Mono', 'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
        lineHeight: '1.65',
      }}
    >
      {/* Welcome line */}
      <div style={{ color: '#8A8A8E', marginBottom: 12, fontSize: '11px' }}>
        Last login: Sat Mar 14 2026 on ttys001
      </div>

      {terminalLines.slice(0, visibleLines).map((line, i) => {
        if (line.type === 'blank') return <div key={i} style={{ height: '1.65em' }} />;

        if (line.type === 'prompt') {
          return (
            <div key={i} className="flex gap-1.5">
              <span style={{ color: '#30D158' }}>{PROMPT}</span>
              <span style={{ color: '#FFFFFF' }}>{line.text}</span>
            </div>
          );
        }

        if (line.type === 'comment') {
          return (
            <div key={i} style={{ color: '#52525B' }}>
              {line.text}
            </div>
          );
        }

        return (
          <div key={i}>
            <ColorizedLine text={line.text} />
          </div>
        );
      })}

      {/* Blinking cursor */}
      {visibleLines >= terminalLines.length && (
        <div className="flex gap-1.5">
          <span style={{ color: '#30D158' }}>{PROMPT}</span>
          <span
            style={{ color: '#FFFFFF' }}
            className="animate-pulse"
          >
            █
          </span>
        </div>
      )}
    </div>
  );
}
