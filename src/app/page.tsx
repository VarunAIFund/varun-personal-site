'use client';

import { useState, useEffect, useCallback } from 'react';
import MacOSDock from '@/components/ui/mac-os-dock';
import { MacWindow, windowThemes } from '@/components/windows/mac-window';
import { FinderWindowContent } from '@/components/windows/finder-window';
import { NotesWindowContent } from '@/components/windows/notes-window';
import { PhotosWindowContent } from '@/components/windows/photos-window';
import { TerminalWindowContent } from '@/components/windows/terminal-window';
import { MailWindowContent } from '@/components/windows/mail-window';
import { CalendarWindowContent } from '@/components/windows/calendar-window';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type WindowState = {
  id: string;
  zIndex: number;
  position: { x: number; y: number };
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  savedPosition?: { x: number; y: number };
};

type WindowsMap = Record<string, WindowState>;

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const dockApps = [
  { id: 'finder',   name: 'About Me',   icon: 'https://cdn.jim-nielsen.com/macos/1024/finder-2021-09-10.png?rf=1024' },
  { id: 'notes',    name: 'Experience', icon: 'https://cdn.jim-nielsen.com/macos/1024/notes-2021-05-25.png?rf=1024' },
  { id: 'photos',   name: 'Projects',   icon: 'https://cdn.jim-nielsen.com/macos/1024/photos-2021-05-28.png?rf=1024' },
  { id: 'terminal', name: 'Skills',     icon: 'https://cdn.jim-nielsen.com/macos/1024/terminal-2021-06-03.png?rf=1024' },
  { id: 'mail',     name: 'Contact',    icon: 'https://cdn.jim-nielsen.com/macos/1024/mail-2021-05-25.png?rf=1024' },
  { id: 'calendar', name: 'Resume',     icon: 'https://cdn.jim-nielsen.com/macos/1024/calendar-2021-04-29.png?rf=1024' },
];

const windowMeta: Record<string, { title: string; icon: string; width: number }> = {
  finder:   { title: 'About Me',   icon: 'https://cdn.jim-nielsen.com/macos/1024/finder-2021-09-10.png?rf=1024',   width: 580 },
  notes:    { title: 'Experience', icon: 'https://cdn.jim-nielsen.com/macos/1024/notes-2021-05-25.png?rf=1024',    width: 660 },
  photos:   { title: 'Projects',   icon: 'https://cdn.jim-nielsen.com/macos/1024/photos-2021-05-28.png?rf=1024',   width: 620 },
  terminal: { title: 'Skills',     icon: 'https://cdn.jim-nielsen.com/macos/1024/terminal-2021-06-03.png?rf=1024', width: 560 },
  mail:     { title: 'Contact',    icon: 'https://cdn.jim-nielsen.com/macos/1024/mail-2021-05-25.png?rf=1024',     width: 600 },
  calendar: { title: 'Resume',     icon: 'https://cdn.jim-nielsen.com/macos/1024/calendar-2021-04-29.png?rf=1024', width: 480 },
};

const windowContent: Record<string, React.ReactNode> = {
  finder:   <FinderWindowContent />,
  notes:    <NotesWindowContent />,
  photos:   <PhotosWindowContent />,
  terminal: <TerminalWindowContent />,
  mail:     <MailWindowContent />,
  calendar: <CalendarWindowContent />,
};

const windowOrder = ['finder', 'notes', 'photos', 'terminal', 'mail', 'calendar'];

let zCounter = 10;
const WINDOW_OFFSET_STEP = 32;

function getInitialPosition(index: number) {
  const base = { x: 80 + index * WINDOW_OFFSET_STEP, y: 52 + index * WINDOW_OFFSET_STEP };
  if (typeof window !== 'undefined') {
    base.x = Math.min(base.x, window.innerWidth - 680);
    base.y = Math.min(base.y, window.innerHeight - 520);
  }
  return base;
}

const initialWindows: WindowsMap = Object.fromEntries(
  windowOrder.map((id, i) => [
    id,
    { id, zIndex: i + 1, position: getInitialPosition(i), isOpen: false, isMinimized: false, isMaximized: false },
  ]),
);

// ---------------------------------------------------------------------------
// Menu Bar
// ---------------------------------------------------------------------------

interface MenuBarProps {
  onOpenWindow: (id: string) => void;
}

function MenuBar({ onOpenWindow }: MenuBarProps) {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-7"
      style={{
        background: 'rgba(0,0,0,0.3)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="flex items-center gap-5">
        <svg className="w-3.5 h-3.5 fill-white opacity-90" viewBox="0 0 814 1000">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-118.4c-58.1-91.8-103.7-247.5-103.7-395.2 0-227.4 148.3-347.7 294-347.7 73.1 0 133.8 48.5 179.9 48.5 43.7 0 113.4-51.2 194.8-51.2 31.1 0 108.2 5.1 172.3 77.6zm-325-66.3c-31.6-37.5-84.8-66.3-138.4-66.3-6.4 0-12.8.6-19.2 1.9 1.3-6.4 1.9-12.8 1.9-19.2 0-59.7-22.4-111.7-62.2-151.5-43.7-43.7-98.3-67.1-152.5-67.1-3.8 0-7.7.3-11.5.6 2.6-8.3 3.8-16.7 3.8-25.6 0-64.1-27.5-119.7-70.6-157.8C254.5 0 199.5-12.8 150 12.8c-3.8 12.8-6.4 25.6-6.4 38.5 0 59.7 22.4 111.7 62.2 151.5 41 41 93 64.1 147.1 67.1 0 3.2-.6 6.4-.6 9.6 0 64.1 27.5 119.7 70.6 157.8 44.9 39.5 101.2 57.4 152.5 57.4 8.3 0 16.7-.6 25-1.9z" />
        </svg>
        <span className="text-white text-xs font-semibold opacity-90">Varun Sharma</span>
        <button onClick={() => onOpenWindow('finder')}   className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity cursor-default">About</button>
        <button onClick={() => onOpenWindow('notes')}    className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity cursor-default">Experience</button>
        <button onClick={() => onOpenWindow('photos')}   className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity cursor-default">Projects</button>
        <button onClick={() => onOpenWindow('terminal')} className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity cursor-default">Skills</button>
        <button onClick={() => onOpenWindow('mail')}     className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity cursor-default">Contact</button>
      </div>

      <div className="flex items-center gap-3 text-white text-xs opacity-90">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1.5 8.5C5.25 4.75 10.38 2.5 12 2.5s6.75 2.25 10.5 6m-3.5 3.5C16.75 9.75 14.38 8.5 12 8.5s-4.75 1.25-7 3.5m3.5 3.5C9.75 14.25 10.88 13.5 12 13.5s2.25.75 3.5 2M12 19a1 1 0 100-2 1 1 0 000 2z" />
        </svg>
        <svg className="w-5 h-3.5" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="white" strokeOpacity="0.8" />
          <rect x="2" y="2" width="16" height="8" rx="1.5" fill="white" />
          <path d="M23 4v4a2 2 0 000-4z" fill="white" fillOpacity="0.4" />
        </svg>
        <span>{date}</span>
        <span className="font-medium">{time}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Home (Window Manager)
// ---------------------------------------------------------------------------

export default function Home() {
  const [windows, setWindows] = useState<WindowsMap>(initialWindows);

  const openWindow = useCallback((id: string) => {
    setWindows(prev => {
      const win = prev[id];
      zCounter += 1;
      if (win.isOpen && win.isMinimized) {
        // Restore from minimized state
        return { ...prev, [id]: { ...win, isMinimized: false, zIndex: zCounter } };
      }
      if (win.isOpen) {
        // Bring to front
        return { ...prev, [id]: { ...win, zIndex: zCounter } };
      }
      // Open fresh
      return { ...prev, [id]: { ...win, isOpen: true, isMinimized: false, zIndex: zCounter } };
    });
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isOpen: false, isMaximized: false, isMinimized: false } }));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows(prev => {
      zCounter += 1;
      return { ...prev, [id]: { ...prev[id], zIndex: zCounter } };
    });
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isMinimized: true } }));
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows(prev => {
      const win = prev[id];
      if (win.isMaximized) {
        return {
          ...prev,
          [id]: {
            ...win,
            isMaximized: false,
            position: win.savedPosition ?? win.position,
            savedPosition: undefined,
          },
        };
      }
      return {
        ...prev,
        [id]: {
          ...win,
          isMaximized: true,
          savedPosition: win.position,
        },
      };
    });
  }, []);

  const moveWindow = useCallback((id: string, pos: { x: number; y: number }) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], position: pos } }));
  }, []);

  const openApps = Object.values(windows).filter(w => w.isOpen).map(w => w.id);

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 120% 80% at 20% 10%, rgba(251,146,60,0.55) 0%, transparent 50%),
          radial-gradient(ellipse 80% 60% at 80% 0%, rgba(167,139,250,0.5) 0%, transparent 45%),
          radial-gradient(ellipse 60% 70% at 10% 80%, rgba(52,211,153,0.3) 0%, transparent 50%),
          radial-gradient(ellipse 90% 50% at 90% 90%, rgba(56,189,248,0.35) 0%, transparent 50%),
          linear-gradient(160deg, #0d0d1a 0%, #1a1030 30%, #0d1a2a 60%, #0d1a14 100%)
        `,
      }}
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Ambient light blobs */}
      <div className="absolute pointer-events-none" style={{ top: '15%', left: '5%', width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,146,60,0.12) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute pointer-events-none" style={{ top: '-10%', right: '10%', width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)', filter: 'blur(50px)' }} />
      <div className="absolute pointer-events-none" style={{ bottom: '10%', left: '15%', width: '30vw', height: '30vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(52,211,153,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <MenuBar onOpenWindow={openWindow} />

      {/* Desktop hint */}
      {openApps.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none"
             style={{ paddingTop: '28px', paddingBottom: '96px' }}>
          <p className="text-white/20 text-sm font-medium">Click an app in the dock to get started</p>
        </div>
      )}

      {/* Windows */}
      <div className="absolute inset-0" style={{ paddingTop: '28px', paddingBottom: '96px' }}>
        {windowOrder.map(id => {
          const win = windows[id];
          if (!win.isOpen || win.isMinimized) return null;
          const meta = windowMeta[id];
          const theme = windowThemes[id];
          return (
            <MacWindow
              key={id}
              id={id}
              title={meta.title}
              icon={meta.icon}
              width={meta.width}
              position={win.position}
              zIndex={win.zIndex}
              isMaximized={win.isMaximized}
              onClose={() => closeWindow(id)}
              onFocus={() => focusWindow(id)}
              onMove={pos => moveWindow(id, pos)}
              onMaximize={() => maximizeWindow(id)}
              onMinimize={() => minimizeWindow(id)}
            >
              {/* Enforce content bg to match theme */}
              <div style={{ background: theme.bg, minHeight: '100%' }}>
                {windowContent[id]}
              </div>
            </MacWindow>
          );
        })}
      </div>

      {/* Dock */}
      <div className="fixed bottom-4 left-0 right-0 flex justify-center" style={{ zIndex: 100 }}>
        <MacOSDock
          apps={dockApps}
          onAppClick={openWindow}
          openApps={openApps}
        />
      </div>
    </div>
  );
}
