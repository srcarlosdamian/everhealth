import React, { useState, useRef, useEffect } from 'react';
import {
  Home as HomeIcon,
  Plus,
  ScanFace,
  FileText,
  FileSpreadsheet,
  Users,
  PawPrint,
  ChevronDown,
  MessageSquare,
  Video,
  SlidersHorizontal,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenVideoModal: () => void;
  onOpenBiometriaModal?: () => void;
  userName: string;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onOpenVideoModal,
  onOpenBiometriaModal,
  userName,
  onLogout,
}) => {
  const [solicitarOpen, setSolicitarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const logoSrc = `${import.meta.env.BASE_URL}assets/logo.png`;
  const displayName = userName.trim() || 'Alejandro Navarro';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'AN';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSolicitarOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    if (solicitarOpen || userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [solicitarOpen, userMenuOpen]);

  return (
    <aside className="hidden lg:flex w-[248px] min-h-screen p-[16px] flex-col shrink-0 bg-white">
      {/* Brand Logo */}
      <div className="pt-[12px] pb-[24px] px-[4px]">
        <img
          src={logoSrc}
          alt="EVER HEALTH"
          onClick={() => onNavigate('home')}
          title="Ever Health"
          className="h-[40px] w-auto object-contain object-left cursor-pointer"
        />
      </div>

      {/* User Selector Dropdown with Configuración & Cerrar sesión */}
      <div className="relative mb-[16px]" ref={userMenuRef}>
        <button
          type="button"
          onClick={() => setUserMenuOpen(!userMenuOpen)}
          title={displayName}
          className="w-full h-[42px] px-[10px] rounded-[10px] bg-[#f5f5f5] hover:bg-[#e5e5e5]/70 flex items-center justify-between cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-[10px] min-w-0">
            <span className="w-[28px] h-[26px] rounded-[6px] bg-[#171717] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
              {initials}
            </span>
            <span className="text-[13px] leading-[20px] font-medium text-[#171717] truncate">
              {displayName}
            </span>
          </div>
          <ChevronDown
            className={`w-[16px] h-[16px] text-[#525252] shrink-0 transition-transform duration-200 ${
              userMenuOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {userMenuOpen && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-full bg-white rounded-[12px] shadow-[0_14px_36px_rgba(0,0,0,0.12)] p-[6px] border border-[#e5e5e5] flex flex-col gap-[2px]">
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen(false);
                onNavigate('mi-perfil');
              }}
              className="w-full h-[40px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] flex items-center gap-[12px] text-[13px] leading-[20px] font-medium text-[#171717] text-left transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-[17px] h-[17px] text-[#525252] shrink-0" />
              <span>Configuración</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen(false);
                onLogout();
              }}
              className="w-full h-[40px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] flex items-center gap-[12px] text-[13px] leading-[20px] font-medium text-[#171717] hover:text-[#d50475] text-left transition-colors cursor-pointer"
            >
              <LogOut className="w-[17px] h-[17px] shrink-0" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-[6px]">
        {/* Inicio */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
            currentView === 'home'
              ? 'bg-[#171717] text-white'
              : 'text-[#525252] hover:bg-[#f5f5f5] hover:text-[#171717]'
          }`}
        >
          <HomeIcon className={`w-[18px] h-[18px] ${currentView === 'home' ? 'text-white' : 'text-[#525252]'}`} />
          <span>Inicio</span>
        </button>

        <hr className="border-[#e5e5e5] my-[6px]" />

        {/* Grupo Solicitar con Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setSolicitarOpen(!solicitarOpen)}
            className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
              solicitarOpen
                ? 'bg-[#171717] text-white'
                : 'bg-[#f5f5f5] hover:bg-[#e5e5e5]/70 text-[#171717]'
            }`}
          >
            <Plus className={`w-[18px] h-[18px] ${solicitarOpen ? 'text-[#d50475]' : 'text-[#d50475]'}`} />
            <span>Solicitar</span>
          </button>

          {solicitarOpen && (
            <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-full bg-white rounded-[12px] shadow-[0_14px_36px_rgba(0,0,0,0.12)] border border-[#e5e5e5] p-[6px] flex flex-col gap-[2px]">
              <button
                type="button"
                onClick={() => {
                  setSolicitarOpen(false);
                  onNavigate('solicitar-chat');
                }}
                className="w-full h-[38px] px-[10px] rounded-[8px] hover:bg-[#f5f5f5] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium text-[#171717] text-left transition-colors cursor-pointer"
              >
                <MessageSquare className="w-[16px] h-[16px] text-[#525252]" />
                <span>Solicitar chat</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSolicitarOpen(false);
                  onOpenVideoModal();
                }}
                className="w-full h-[38px] px-[10px] rounded-[8px] hover:bg-[#f5f5f5] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium text-[#171717] text-left transition-colors cursor-pointer"
              >
                <Video className="w-[16px] h-[16px] text-[#d50475]" />
                <span>Solicitar videoconsulta</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSolicitarOpen(false);
                  if (onOpenBiometriaModal) {
                    onOpenBiometriaModal();
                  } else {
                    onNavigate('biometria');
                  }
                }}
                className="w-full h-[38px] px-[10px] rounded-[8px] hover:bg-[#f5f5f5] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium text-[#171717] text-left transition-colors cursor-pointer"
              >
                <ScanFace className="w-[16px] h-[16px] text-[#525252]" />
                <span>Biometría facial</span>
              </button>
            </div>
          )}
        </div>

        <hr className="border-[#e5e5e5] my-[6px]" />

        {/* Historial consultas */}
        <button
          type="button"
          onClick={() => onNavigate('historial-consultas')}
          className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
            currentView === 'historial-consultas'
              ? 'bg-[#171717] text-white'
              : 'text-[#525252] hover:bg-[#f5f5f5] hover:text-[#171717]'
          }`}
        >
          <FileText className={`w-[18px] h-[18px] ${currentView === 'historial-consultas' ? 'text-white' : 'text-[#525252]'}`} />
          <span>Historial consultas</span>
        </button>

        {/* Historia clínica */}
        <button
          type="button"
          onClick={() => onNavigate('historia-clinica')}
          className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
            currentView === 'historia-clinica'
              ? 'bg-[#171717] text-white'
              : 'text-[#525252] hover:bg-[#f5f5f5] hover:text-[#171717]'
          }`}
        >
          <FileSpreadsheet className={`w-[18px] h-[18px] ${currentView === 'historia-clinica' ? 'text-white' : 'text-[#525252]'}`} />
          <span>Historia clínica</span>
        </button>

        <hr className="border-[#e5e5e5] my-[6px]" />

        {/* Familiares */}
        <button
          type="button"
          onClick={() => onNavigate('familiares')}
          className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
            currentView === 'familiares'
              ? 'bg-[#171717] text-white'
              : 'text-[#525252] hover:bg-[#f5f5f5] hover:text-[#171717]'
          }`}
        >
          <Users className={`w-[18px] h-[18px] ${currentView === 'familiares' ? 'text-white' : 'text-[#525252]'}`} />
          <span>Familiares</span>
        </button>

        {/* Mascotas */}
        <button
          type="button"
          onClick={() => onNavigate('mascotas')}
          className={`w-full h-[42px] px-[12px] rounded-[10px] flex items-center gap-[10px] text-[13px] leading-[20px] font-medium transition-colors cursor-pointer ${
            currentView === 'mascotas'
              ? 'bg-[#171717] text-white'
              : 'text-[#525252] hover:bg-[#f5f5f5] hover:text-[#171717]'
          }`}
        >
          <PawPrint className={`w-[18px] h-[18px] ${currentView === 'mascotas' ? 'text-white' : 'text-[#525252]'}`} />
          <span>Mascotas</span>
        </button>
      </nav>
    </aside>
  );
};
