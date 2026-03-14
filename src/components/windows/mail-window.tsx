'use client';

import { useState } from 'react';

type MessageId = 'email' | 'linkedin' | 'github' | 'phone';

const mailboxes = [
  { id: 'inbox', label: 'Inbox', count: 4 },
  { id: 'sent', label: 'Sent', count: 0 },
  { id: 'drafts', label: 'Drafts', count: 1 },
];

const messages: {
  id: MessageId;
  from: string;
  subject: string;
  preview: string;
  time: string;
  color: string;
  body: string;
  action: { label: string; href: string };
}[] = [
  {
    id: 'email',
    from: 'vas001@ucsd.edu',
    subject: 'Say Hello 👋',
    preview: 'Best way to reach me directly...',
    time: 'Now',
    color: '#7C3AED',
    body: "The best way to reach me is directly by email. I'm responsive and always happy to discuss new opportunities, collaborations, or anything AI/software related.\n\nI'm currently open to full-time roles, internships, and research collaborations starting Summer 2026.",
    action: { label: 'Send Email', href: 'mailto:vas001@ucsd.edu' },
  },
  {
    id: 'linkedin',
    from: 'LinkedIn',
    subject: 'Connect with Varun',
    preview: 'Professional profile and work history...',
    time: 'Today',
    color: '#0A66C2',
    body: "Connect with me on LinkedIn to see my full professional history, endorsements, and activity.\n\nI post occasionally about AI, software engineering, and things I'm building.",
    action: { label: 'View LinkedIn', href: 'https://linkedin.com/in/varun-sharma' },
  },
  {
    id: 'github',
    from: 'GitHub',
    subject: 'See My Code',
    preview: 'Projects, contributions, and repos...',
    time: 'Today',
    color: '#1C1C1E',
    body: "Browse my GitHub to see code, projects, and contributions. Most of my personal and academic projects live here.\n\nCurrently working on a few things I'll be open-sourcing soon.",
    action: { label: 'Visit GitHub', href: 'https://github.com/varunsharma' },
  },
  {
    id: 'phone',
    from: 'Phone',
    subject: '(408) 505-2376',
    preview: 'Available for calls and texts...',
    time: 'Anytime',
    color: '#34C759',
    body: 'Feel free to call or text. I\'m generally available during Pacific hours (PST).\n\nFor initial outreach, email is preferred — but if we\'re already in conversation, calling works great.',
    action: { label: 'Call Now', href: 'tel:4085052376' },
  },
];

export function MailWindowContent() {
  const [activeMessage, setActiveMessage] = useState<MessageId>('email');
  const msg = messages.find(m => m.id === activeMessage)!;

  return (
    <div className="flex h-full" style={{ minHeight: 0, fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      {/* Mailboxes pane */}
      <div
        className="shrink-0 py-2"
        style={{ width: 130, background: 'rgba(236,236,236,0.95)', borderRight: '1px solid rgba(0,0,0,0.08)' }}
      >
        <p className="px-3 mb-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: '#8A8A8E' }}>
          Mailboxes
        </p>
        {mailboxes.map(mb => (
          <div
            key={mb.id}
            className="flex items-center justify-between px-3 py-1.5"
          >
            <span className="text-xs" style={{ color: '#3A3A3C' }}>{mb.label}</span>
            {mb.count > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                    style={{ background: '#007AFF' }}>
                {mb.count}
              </span>
            )}
          </div>
        ))}

        <div className="mx-2 my-2" style={{ height: '1px', background: 'rgba(0,0,0,0.1)' }} />

        <p className="px-3 mb-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: '#8A8A8E' }}>
          Accounts
        </p>
        <div className="px-3 py-1.5">
          <span className="text-xs" style={{ color: '#3A3A3C' }}>vas001@ucsd.edu</span>
        </div>
      </div>

      {/* Message list */}
      <div
        className="shrink-0 overflow-y-auto"
        style={{ width: 195, borderRight: '1px solid rgba(0,0,0,0.08)', background: '#FAFAFA' }}
      >
        {messages.map(m => (
          <button
            key={m.id}
            onClick={() => setActiveMessage(m.id)}
            className="w-full text-left px-3 py-2.5 transition-colors"
            style={{
              background: activeMessage === m.id ? '#007AFF' : 'transparent',
              borderBottom: '1px solid rgba(0,0,0,0.05)',
            }}
          >
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-xs font-semibold"
                    style={{ color: activeMessage === m.id ? '#FFFFFF' : '#1C1C1E' }}>
                {m.from}
              </span>
              <span className="text-[10px]"
                    style={{ color: activeMessage === m.id ? 'rgba(255,255,255,0.7)' : '#8A8A8E' }}>
                {m.time}
              </span>
            </div>
            <p className="text-xs font-medium truncate"
               style={{ color: activeMessage === m.id ? 'rgba(255,255,255,0.9)' : '#3A3A3C' }}>
              {m.subject}
            </p>
            <p className="text-xs truncate"
               style={{ color: activeMessage === m.id ? 'rgba(255,255,255,0.65)' : '#8A8A8E' }}>
              {m.preview}
            </p>
          </button>
        ))}
      </div>

      {/* Reading pane */}
      <div className="flex-1 overflow-y-auto bg-white p-4">
        <div className="pb-3 mb-3" style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
          <h3 className="text-sm font-semibold mb-2" style={{ color: '#1C1C1E' }}>{msg.subject}</h3>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                 style={{ background: msg.color }}>
              {msg.from[0]}
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: '#1C1C1E' }}>{msg.from}</p>
              <p className="text-[10px]" style={{ color: '#8A8A8E' }}>To: you@yourcompany.com</p>
            </div>
          </div>
        </div>

        <div className="text-xs leading-relaxed whitespace-pre-line mb-4" style={{ color: '#3A3A3C' }}>
          {msg.body}
        </div>

        <a
          href={msg.action.href}
          target={msg.action.href.startsWith('http') ? '_blank' : undefined}
          rel={msg.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
          style={{ background: '#007AFF' }}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          {msg.action.label}
        </a>

        <div className="mt-6 pt-3" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <p className="text-[10px]" style={{ color: '#C7C7CC' }}>
            Based in Milpitas, CA · Open to remote &amp; in-person roles
          </p>
        </div>
      </div>
    </div>
  );
}
