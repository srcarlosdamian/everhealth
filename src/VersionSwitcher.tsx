import React, { useState, useRef, useEffect } from 'react';
import { Palette } from 'lucide-react';

interface VersionSwitcherProps {
  currentVersion: 'v1' | 'v2' | 'v3' | 'v4';
  buttonClassName?: string;
}

export const VersionSwitcher: React.FC<VersionSwitcherProps> = ({
  currentVersion,
  buttonClassName = 'w-10 h-10 rounded-[10px] hover:bg-[#f8f8f7] flex items-center justify-center text-[#475569] cursor-pointer',
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', onOutside);
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const versions: { id: 'v1' | 'v2' | 'v3' | 'v4'; label: string; path: string }[] = [
    { id: 'v1', label: 'V1', path: `${import.meta.env.BASE_URL}#/home` },
    { id: 'v2', label: 'V2', path: `${import.meta.env.BASE_URL}v2` },
    { id: 'v3', label: 'V3', path: `${import.meta.env.BASE_URL}v3` },
    { id: 'v4', label: 'V4', path: `${import.meta.env.BASE_URL}v4` },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        title="Cambiar versión"
        aria-label="Cambiar versión"
        className={buttonClassName}
      >
        <Palette className="w-[19px] h-[19px]" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[210px] bg-white rounded-[10px] shadow-[0_16px_40px_rgba(0,0,0,0.16)] border border-[#e2e8f0] p-2.5 flex flex-col gap-2 font-[family-name:Helvetica]"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748b] px-0.5">
            Versiones
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {versions.map((v) => {
              const active = v.id === currentVersion;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    if (!active) {
                      window.location.href = v.path;
                    }
                  }}
                  className={`h-[30px] rounded-[6px] text-[12px] font-bold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#d50475] border-[#d50475] text-white'
                      : 'bg-white border-[#e2e8f0] text-black hover:border-black'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
