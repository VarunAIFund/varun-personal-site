'use client';

const YEAR = 2026;
const MONTH = 2; // 0-indexed: March

const monthName = 'March 2026';
const daysInMonth = 31;
const firstDayOfWeek = 0; // March 1 2026 = Sunday
const TODAY = 14;

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type CalEvent = {
  day: number;
  label: string;
  color: string;
};

const events: CalEvent[] = [
  { day: 1,  label: 'AI Fund',      color: '#059669' },
  { day: 1,  label: 'DLAI',         color: '#7C3AED' },
  { day: 6,  label: 'UCSD Midterm', color: '#0EA5E9' },
  { day: 14, label: 'Today',        color: '#FF3B30' },
  { day: 15, label: 'Visa Offer',   color: '#1A56DB' },
  { day: 20, label: 'MediMinder',   color: '#E11D48' },
  { day: 28, label: 'Sprint Review',color: '#059669' },
];

function getEventsByDay(day: number) {
  return events.filter(e => e.day === day);
}

export function CalendarWindowContent() {
  // Build grid cells: empty slots for days before the 1st, then 1–31
  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="flex flex-col bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      {/* Month header */}
      <div
        className="flex items-center justify-between px-4 py-3 shrink-0"
        style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', background: 'rgba(245,245,247,0.98)' }}
      >
        <button className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors">
          <svg className="w-3.5 h-3.5" style={{ color: '#007AFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="text-sm font-bold" style={{ color: '#1C1C1E' }}>{monthName}</span>
        <button className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors">
          <svg className="w-3.5 h-3.5" style={{ color: '#007AFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 shrink-0" style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        {DAY_LABELS.map(d => (
          <div key={d} className="py-1.5 text-center text-[10px] font-semibold uppercase tracking-wide"
               style={{ color: d === 'Sun' ? '#FF3B30' : '#8A8A8E' }}>
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 flex-1">
        {cells.map((day, idx) => {
          const isToday = day === TODAY;
          const dayEvents = day ? getEventsByDay(day) : [];
          const isSunday = idx % 7 === 0;

          return (
            <div
              key={idx}
              className="relative"
              style={{
                minHeight: 64,
                border: '1px solid rgba(0,0,0,0.05)',
                borderTop: 'none',
                borderLeft: isSunday ? 'none' : '1px solid rgba(0,0,0,0.05)',
                background: isToday ? 'rgba(255,59,48,0.04)' : 'transparent',
              }}
            >
              {day && (
                <div className="p-1">
                  {/* Day number */}
                  <div className="flex justify-end mb-0.5">
                    {isToday ? (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
                        style={{ background: '#FF3B30' }}
                      >
                        {day}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium w-5 h-5 flex items-center justify-center"
                            style={{ color: isSunday ? '#FF3B30' : '#1C1C1E' }}>
                        {day}
                      </span>
                    )}
                  </div>

                  {/* Events */}
                  <div className="space-y-0.5">
                    {dayEvents.map((ev, i) => (
                      <div
                        key={i}
                        className="text-white text-[9px] px-1 py-0.5 rounded truncate font-medium"
                        style={{ background: ev.color }}
                      >
                        {ev.label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Resume download footer */}
      <div
        className="px-4 py-3 flex items-center gap-3 shrink-0"
        style={{ borderTop: '1px solid rgba(0,0,0,0.08)', background: 'rgba(245,245,247,0.8)' }}
      >
        <div className="flex-1">
          <p className="text-xs font-semibold" style={{ color: '#1C1C1E' }}>Varun Sharma — Resume</p>
          <p className="text-[10px]" style={{ color: '#8A8A8E' }}>Updated March 2026 · AI/ML, Full-Stack, SWE</p>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90 shrink-0"
          style={{ background: '#FF3B30' }}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF
        </a>
      </div>
    </div>
  );
}
