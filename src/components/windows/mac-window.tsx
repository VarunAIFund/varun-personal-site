'use client';

import { useRef, useCallback } from 'react';

export type WindowTheme = {
  bg: string;
  titleBg: string;
  border: string;
  light: boolean;
  blur?: boolean;
};

export const windowThemes: Record<string, WindowTheme> = {
  finder: {
    bg: 'rgba(236,236,236,0.97)',
    titleBg: 'rgba(213,213,213,0.98)',
    border: 'rgba(0,0,0,0.18)',
    light: true,
    blur: true,
  },
  notes: {
    bg: '#FAF3DC',
    titleBg: '#EDE3C0',
    border: 'rgba(0,0,0,0.14)',
    light: true,
    blur: false,
  },
  photos: {
    bg: '#FFFFFF',
    titleBg: 'rgba(245,245,247,0.98)',
    border: 'rgba(0,0,0,0.1)',
    light: true,
    blur: true,
  },
  terminal: {
    bg: '#000000',
    titleBg: '#2D2D2D',
    border: 'rgba(255,255,255,0.1)',
    light: false,
    blur: false,
  },
  mail: {
    bg: '#FFFFFF',
    titleBg: 'rgba(235,235,235,0.98)',
    border: 'rgba(0,0,0,0.1)',
    light: true,
    blur: true,
  },
  calendar: {
    bg: '#FFFFFF',
    titleBg: 'rgba(235,235,235,0.98)',
    border: 'rgba(0,0,0,0.1)',
    light: true,
    blur: true,
  },
};

export interface MacWindowProps {
  id: string;
  title: string;
  icon: string;
  width: number;
  position: { x: number; y: number };
  zIndex: number;
  children: React.ReactNode;
  isMaximized: boolean;
  onClose: () => void;
  onFocus: () => void;
  onMove: (pos: { x: number; y: number }) => void;
  onMaximize: () => void;
  onMinimize: () => void;
}

export function MacWindow({
  id,
  title,
  icon,
  width,
  position,
  zIndex,
  children,
  isMaximized,
  onClose,
  onFocus,
  onMove,
  onMaximize,
  onMinimize,
}: MacWindowProps) {
  const theme = windowThemes[id] ?? windowThemes.finder;
  const dragOffset = useRef<{ x: number; y: number } | null>(null);

  const handleTitleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      onFocus();
      dragOffset.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };

      const handleMouseMove = (ev: MouseEvent) => {
        if (!dragOffset.current) return;
        onMove({
          x: ev.clientX - dragOffset.current.x,
          y: ev.clientY - dragOffset.current.y,
        });
      };

      const handleMouseUp = () => {
        dragOffset.current = null;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [position, onFocus, onMove],
  );

  // const handleMinimize = useCallback(
  //   (e: React.MouseEvent) => {
  //     e.stopPropagation();
  //     setIsAnimatingOut(true);
  //     setTimeout(() => {
  //       setIsAnimatingOut(false);
  //       onMinimize();
  //     }, 200);
  //   },
  //   [onMinimize],
  // );

  const sharedStyle: React.CSSProperties = {
    zIndex,
    background: theme.bg,
    ...(theme.blur
      ? {
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }
      : {}),
    border: `1px solid ${theme.border}`,
    boxShadow: theme.light
      ? '0 20px 60px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.12)'
      : '0 28px 70px rgba(0,0,0,0.65), 0 8px 24px rgba(0,0,0,0.4)',
    userSelect: 'none',
  };

  const positionStyle: React.CSSProperties = {
    left: position.x,
    top: position.y,
    width,
    maxHeight: '72vh',
  };

  const titleTextColor = theme.light ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.6)';
  const dividerColor = theme.light ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.07)';
  const scrollbarColor = theme.light
    ? 'rgba(0,0,0,0.2) transparent'
    : 'rgba(255,255,255,0.15) transparent';

  return (
    <div
      className="absolute rounded-xl overflow-hidden flex flex-col"
      style={{ ...sharedStyle, ...positionStyle }}
      onMouseDown={onFocus}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-3.5 py-2.5 shrink-0 cursor-grab active:cursor-grabbing"
        style={{
          background: theme.titleBg,
          borderBottom: `1px solid ${dividerColor}`,
        }}
        onMouseDown={handleTitleMouseDown}
      >
        {/* Traffic lights */}
        <button
          className="w-3 h-3 rounded-full bg-[#FF5F57] shrink-0"
          style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.15)' }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          onMouseDown={(e) => e.stopPropagation()}
        />
        <button
          className="w-3 h-3 rounded-full bg-[#FEBC2E] shrink-0"
          style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.12)' }}
          onMouseDown={(e) => e.stopPropagation()}
        />
        <button
          className="w-3 h-3 rounded-full bg-[#28C840] shrink-0"
          style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.12)' }}
          onMouseDown={(e) => e.stopPropagation()}
        />

        {/* Title */}
        <div className="flex items-center gap-1.5 ml-auto mr-auto">
          <img src={icon} alt={title} className="w-3.5 h-3.5 object-contain" />
          <span className="text-xs font-semibold" style={{ color: titleTextColor }}>
            {title}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className="overflow-y-auto flex-1"
        style={{ scrollbarWidth: 'thin', scrollbarColor }}
      >
        {children}
      </div>
    </div>
  );
}
