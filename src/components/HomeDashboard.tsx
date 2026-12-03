import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { EVR100Home } from './EVR100Home';
import { SolicitarChat } from './SolicitarChat';
import { CuestionarioMedico } from './CuestionarioMedico';
import { DesignSystemPage } from './DesignSystemPage';
import { LogoutConfirmModal } from '../design-system/molecules/LogoutConfirmModal';
import { ModalVideoConsulta } from './ModalVideoConsulta';
import { ModalSolicitarChat } from './ModalSolicitarChat';
import { ModalDocumentos } from './ModalDocumentos';
import { ChatMedicoActivo } from './ChatMedicoActivo';
import { VideoconsultaActiva } from './VideoconsultaActiva';
import { Toast } from '../design-system/atoms/Toast';
import { HelpCenter } from './HelpCenter';
import { Biometria } from './Biometria';
import { ModalBiometria } from './ModalBiometria';
import { ModalCalificacion } from './ModalCalificacion';
import { HistorialConsultas } from './HistorialConsultas';
import { HistoriaClinica } from './HistoriaClinica';
import { Familiares } from './Familiares';
import { Mascotas } from './Mascotas';
import { MiPerfil } from './MiPerfil';
import { LanguageSelector } from './LanguageSelector';
import {
  PlusCircle,
  Bell,
  HelpCircle,
  Palette,
  Info,
  Mail,
  Phone,
  MapPin,
  FileText,
  Check,
  Trash2,
  X,
  Menu,
  Calendar,
  Home as HomeIcon,
  Video,
  MessageSquare,
  ScanFace,
  FileSpreadsheet,
  Users,
  PawPrint,
  SlidersHorizontal,
  LogOut,
  FileUp,
  ArrowUpRight,
  Star,
  ArrowRight,
} from 'lucide-react';

interface HomeDashboardProps {
  userName: string;
  onLogout: () => void;
  currentView?: string;
  onNavigate?: (view: string) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  userName,
  onLogout,
  currentView: externalCurrentView,
  onNavigate: externalOnNavigate,
}) => {
  const [internalView, setInternalView] = useState<string>('home');
  const currentView = externalCurrentView || internalView;

  const setCurrentView = (view: string) => {
    if (externalOnNavigate) {
      externalOnNavigate(view);
    } else {
      setInternalView(view);
    }
  };
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isBiometriaIntroModalOpen, setIsBiometriaIntroModalOpen] = useState(false);
  const [isCalificacionModalOpen, setIsCalificacionModalOpen] = useState(false);
  const [isLiveConsultationBannerActive, setIsLiveConsultationBannerActive] = useState(false);
  const [isDesignSystemHover, setIsDesignSystemHover] = useState(false);
  const [homeWidth, setHomeWidth] = useState<800 | 1100 | 1200 | 1300>(800);
  const [contentWidth, setContentWidth] = useState<800 | 1100 | 1200 | 1300>(1200);
  const activeWidth = currentView === 'home' ? homeWidth : contentWidth;
  const designSystemMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (designSystemMenuRef.current && !designSystemMenuRef.current.contains(e.target as Node)) {
        setIsDesignSystemHover(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDesignSystemHover(false);
    };
    if (isDesignSystemHover) {
      document.addEventListener('mousedown', onOutside);
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [isDesignSystemHover]);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [chatModalTab, setChatModalTab] = useState<'agendar' | 'ahora'>('agendar');
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isChatActivoOpen, setIsChatActivoOpen] = useState(currentView === 'chat-activo');
  const [isVideoConsultaActivaOpen, setIsVideoConsultaActivaOpen] = useState(currentView === 'videoconsulta');
  const [videoDoctorName, setVideoDoctorName] = useState('Dr. Bruno Peñas');
  const [videoSpecialty, setVideoSpecialty] = useState('Medicina General · Ever Health');
  const [videoReason, setVideoReason] = useState('Primera consulta - Test');
  const [selectedChatDoctor, setSelectedChatDoctor] = useState('Dra. María Fernández');
  const [chatDoctorSpecialty, setChatDoctorSpecialty] = useState('');
  const [chatConsultationReason, setChatConsultationReason] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [triggerAddFamiliar, setTriggerAddFamiliar] = useState(false);
  const [triggerAddMascota, setTriggerAddMascota] = useState(false);

  // Top Header Notifications State & Dropdown
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifSoundEnabled, setNotifSoundEnabled] = useState(true);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'Videoconsulta en 10 minutos',
      desc: 'Dr. Pérez te espera en la sala de espera virtual.',
      time: 'Hace 5 min',
    },
    {
      id: '2',
      title: 'Informe médico disponible',
      desc: 'La Dra. Carmen Morales ha adjuntado tu analítica clínica.',
      time: 'Hace 2 horas',
    },
    {
      id: '3',
      title: 'Recordatorio de cita dermatológica',
      desc: 'Mañana a las 11:30 tienes tu revisión programada.',
      time: 'Ayer',
    },
  ]);

  // Top Header Info / Support Dropdown
  const [isHeaderInfoOpen, setIsHeaderInfoOpen] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  // Mobile Drawer & Mobile User Dropdown
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const logoSrc = `${import.meta.env.BASE_URL}assets/logo.png`;
  const displayName = userName.trim() || 'Alejandro Navarro';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'AN';

  // If in biometria mode, render full-page Biometria
  if (currentView === 'biometria') {
    return (
      <Biometria onBackToHome={() => setCurrentView('home')} userName={userName} />
    );
  }

  // If in questionnaire mode, render full-screen CuestionarioMedico (EVR - 45 through 107)
  if (currentView === 'cuestionario') {
    return (
      <CuestionarioMedico onBackToHome={() => setCurrentView('home')} />
    );
  }

  // If in design-system mode, render full-page DesignSystemPage (no modal, same 800px max-width & sidebar)
  if (currentView === 'design-system') {
    return (
      <DesignSystemPage onBackToHome={() => setCurrentView('home')} />
    );
  }

  // Vista de Chat Médico Activo: Página completa dedicada (estilo Onboarding), sin sidebar ni controles de salida distintos a finalizar
  if (isChatActivoOpen || currentView === 'chat-activo') {
    return (
      <ChatMedicoActivo
        doctorName={selectedChatDoctor}
        doctorSpecialty={chatDoctorSpecialty || 'Medicina General · Ever Health'}
        initialReason={chatConsultationReason || 'Consulta médica inmediata'}
        onEndChat={() => {
          setIsChatActivoOpen(false);
          setToastMsg('Consulta finalizada con éxito. Informe médico guardado en tu historia clínica.');
          setCurrentView('historial-consultas');
        }}
      />
    );
  }

  // Vista de Videoconsulta Activa (Google Meet style): Pre-llamada (Lobby) y Consulta con 2 vistas + chat lateral
  if (isVideoConsultaActivaOpen || currentView === 'videoconsulta') {
    return (
      <VideoconsultaActiva
        doctorName={videoDoctorName}
        doctorSpecialty={videoSpecialty}
        consultationReason={videoReason}
        userName={userName}
        onBackToHome={() => {
          setIsVideoConsultaActivaOpen(false);
          setCurrentView('home');
        }}
        onEndCall={() => {
          setIsVideoConsultaActivaOpen(false);
          setToastMsg('Videoconsulta finalizada con éxito. Informe médico guardado en tu historia clínica.');
          setCurrentView('historial-consultas');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-white flex flex-col lg:flex-row">
      {/* Sidebar with EVR-121 */}
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenVideoModal={() => setIsVideoModalOpen(true)}
        onOpenBiometriaModal={() => setIsBiometriaIntroModalOpen(true)}
        userName={userName}
        onLogout={() => setIsLogoutModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header - Adaptado con versión mobile idéntica al diseño solicitado */}
        <header className="w-full h-[56px] px-3 sm:px-6 lg:px-8 flex items-center justify-between border-b border-[#f1f5f9] lg:border-b-0 bg-white sticky top-0 z-40">
          {/* Mobile Left: Menú Hamburguesa + Logo Ever Health */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden min-w-0">
            <button
              type="button"
              onClick={() => {
                setMobileDrawerOpen(true);
                setIsNotifOpen(false);
                setIsHeaderInfoOpen(false);
                setUserMenuOpen(false);
              }}
              className="p-1.5 rounded-[6px] hover:bg-[#f1f5f9] text-black transition-colors cursor-pointer shrink-0"
              aria-label="Abrir menú"
              title="Menú"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
            </button>
            <img
              src={logoSrc}
              alt="EVER HEALTH"
              onClick={() => setCurrentView('home')}
              title="Ever Health"
              className="h-[24px] sm:h-[32px] w-auto max-w-[115px] sm:max-w-none object-contain cursor-pointer shrink-0"
            />
          </div>

          {/* Desktop Spacer (para empujar elementos a la derecha en pantallas grandes) */}
          <div className="hidden lg:block" />

          {/* Right: Acciones rápidas (+), Notificaciones, Información, Usuario */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            
            {/* Botón de Acciones Rápidas (Icono PlusCircle en rosa #d50475 con dropdown oficial) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsQuickActionsOpen(!isQuickActionsOpen);
                  setIsNotifOpen(false);
                  setIsHeaderInfoOpen(false);
                  setUserMenuOpen(false);
                }}
                className="p-1.5 cursor-pointer text-[#d50475] hover:opacity-80 transition-opacity"
                title="Acciones rápidas"
              >
                <PlusCircle className="w-[22px] h-[22px] text-[#d50475]" />
              </button>

              {isQuickActionsOpen && (
                <div className="fixed left-3 right-3 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+8px)] z-50 sm:w-[295px] max-w-[360px] sm:max-w-none mx-auto sm:mx-0 bg-white rounded-[10px] shadow-[0_12px_32px_rgba(0,0,0,0.14)] p-1.5 border border-[#e2e8f0] flex flex-col gap-0.5 animate-fadeIn font-[family-name:Helvetica]">
                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setCurrentView('solicitar-chat');
                      setChatModalTab('agendar');
                      setIsChatModalOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <Calendar className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                    <span className="whitespace-nowrap">Solicitar una cita</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setIsVideoModalOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <Video className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                    <span className="whitespace-nowrap">Solicitar una videoconsulta</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setIsBiometriaIntroModalOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <ScanFace className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                    <span className="whitespace-nowrap">Biometría facial</span>
                  </button>

                  <div className="w-full h-[1px] bg-[#f1f5f9] my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setCurrentView('familiares');
                      setTriggerAddFamiliar(true);
                      setTimeout(() => setTriggerAddFamiliar(false), 300);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <Users className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                    <span className="whitespace-nowrap">Añadir familia</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setCurrentView('mascotas');
                      setTriggerAddMascota(true);
                      setTimeout(() => setTriggerAddMascota(false), 300);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <PawPrint className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                    <span className="whitespace-nowrap">Añadir mascota</span>
                  </button>

                  <div className="w-full h-[1px] bg-[#f1f5f9] my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickActionsOpen(false);
                      setCurrentView('historia-clinica');
                      setIsDocsModalOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] text-black flex items-center justify-between gap-3 text-[15px] font-normal transition-colors cursor-pointer text-left whitespace-nowrap group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileUp className="w-5 h-5 text-[#64748b] group-hover:text-black transition-colors shrink-0" />
                      <span className="whitespace-nowrap">Subir documentos</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94a3b8] group-hover:text-black transition-colors shrink-0 ml-auto" />
                  </button>
                </div>
              )}
            </div>
            
            {/* Botón de Notificaciones con puntito verde arriba a la derecha */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsNotifOpen(!isNotifOpen);
                  setIsQuickActionsOpen(false);
                  setIsHeaderInfoOpen(false);
                  setUserMenuOpen(false);
                }}
                className="text-black hover:opacity-75 p-1.5 cursor-pointer relative"
                title="Notificaciones"
              >
                <Bell className="w-[20px] h-[20px]" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#10b981] ring-2 ring-white" />
                )}
              </button>

              {/* Dropdown de Notificaciones matching media_1793946759811_e5456969.png */}
              {isNotifOpen && (
                <div className="fixed left-3 right-3 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+8px)] z-50 sm:w-[320px] max-w-[360px] sm:max-w-none mx-auto sm:mx-0 bg-white rounded-[14px] shadow-[0_16px_40px_rgba(0,0,0,0.14)] p-4 border border-[#e2e8f0] flex flex-col gap-3 animate-fadeIn">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[16px] font-bold text-black">Notificaciones</h3>
                      {notifications.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setNotifications([])}
                          className="text-[11px] font-bold text-[#d50475] hover:underline cursor-pointer"
                        >
                          Borrar todas
                        </button>
                      )}
                    </div>
                    <p className="text-[12px] text-[var(--color-text-description)] font-normal">
                      Aquí puedes ver tus consultas pendientes de hoy
                    </p>
                  </div>

                  {/* Lista de notificaciones o estado vacío */}
                  <div className="flex flex-col divide-y divide-[#f1f5f9] max-h-[260px] overflow-y-auto custom-scrollbar-minimal">
                    {notifications.length === 0 ? (
                      <div className="py-8 flex flex-col items-center justify-center text-center gap-2">
                        <div className="w-8 h-8 rounded-full border border-[#cbd5e1] flex items-center justify-center text-[#64748b]">
                          <Check className="w-4 h-4 text-[#64748b]" />
                        </div>
                        <span className="text-[14px] font-medium text-[#64748b]">
                          No hay notificaciones pendientes
                        </span>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className="py-2.5 flex items-start justify-between gap-2 group">
                          <div className="flex flex-col min-w-0">
                            <span className="text-[13px] font-bold text-black leading-tight">
                              {notif.title}
                            </span>
                            <span className="text-[12px] text-[#64748b] leading-tight mt-0.5">
                              {notif.desc}
                            </span>
                            <span className="text-[10px] text-[#94a3b8] mt-1">
                              {notif.time}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setNotifications(notifications.filter((n) => n.id !== notif.id))
                            }
                            className="p-1 rounded-full text-[#94a3b8] hover:text-[#ef4444] hover:bg-[#fef2f2] cursor-pointer transition-colors shrink-0"
                            title="Eliminar notificación"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Footer del dropdown: Toggle Sonido de notificaciones */}
                  <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[12px] text-[#475569] leading-tight">
                        Sonido, Activa o desactiva el sonido de las notificaciones.
                      </span>
                      <span className="text-[12px] font-bold text-black mt-0.5">
                        {notifSoundEnabled ? 'Activado' : 'Desactivado'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setNotifSoundEnabled(!notifSoundEnabled)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 relative shrink-0 cursor-pointer ${
                        notifSoundEnabled ? 'bg-[#d50475]' : 'bg-[#cbd5e1]'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          notifSoundEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Botón de Información / Soporte -> Help Center */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsHelpCenterOpen(!isHelpCenterOpen);
                  setIsQuickActionsOpen(false);
                  setIsNotifOpen(false);
                  setUserMenuOpen(false);
                }}
                className={`text-black hover:opacity-75 p-1.5 cursor-pointer transition-colors ${
                  isHelpCenterOpen ? 'bg-[#f1f5f9] rounded-full' : ''
                }`}
                title="Help Center y Soporte Ever Health"
                aria-label="Abrir Help Center"
              >
                <Info className="w-[20px] h-[20px]" />
              </button>
            </div>

            {/* Usuario en Mobile: Iniciales con menú homologado a 16px regular y hover neutral */}
            <div className="relative lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(!userMenuOpen);
                  setIsNotifOpen(false);
                  setIsHeaderInfoOpen(false);
                  setIsQuickActionsOpen(false);
                }}
                className="w-8 h-8 rounded-[6px] bg-[#e2e8f0] text-black text-[12px] font-bold flex items-center justify-center cursor-pointer hover:bg-[#cbd5e1] transition-colors"
                title={displayName}
              >
                {initials}
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[220px] bg-white rounded-[10px] shadow-[0_12px_32px_rgba(0,0,0,0.14)] p-1.5 border border-[#e2e8f0] flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setCurrentView('mi-perfil');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] flex items-center gap-3 text-[16px] font-normal text-black text-left transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-5 h-5 text-[#64748b] shrink-0" />
                    <span>Configuración</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setIsLogoutModalOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[6px] hover:bg-[#f1f5f9] flex items-center gap-3 text-[16px] font-normal text-black text-left transition-colors cursor-pointer"
                  >
                    <LogOut className="w-5 h-5 text-[#64748b] shrink-0" />
                    <span>Cerrar sesión</span>
                  </button>
                </div>
              )}
            </div>

            {/* Extras visibles en Desktop: Dropdown fijo de Estilos / Pruebas */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="relative" ref={designSystemMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsDesignSystemHover((v) => !v)}
                  aria-expanded={isDesignSystemHover}
                  aria-haspopup="menu"
                  className={`p-1.5 cursor-pointer transition-colors flex items-center justify-center rounded-[6px] ${
                    isDesignSystemHover
                      ? 'bg-[#f1f5f9] text-[#d50475]'
                      : 'text-black hover:bg-[#f1f5f9]'
                  }`}
                  title="Estilos, anchura y versiones"
                  aria-label="Estilos, anchura y versiones"
                >
                  <Palette className="w-[20px] h-[20px]" />
                </button>

                {isDesignSystemHover && (
                  <div
                    role="menu"
                    className="absolute right-0 top-[calc(100%+8px)] z-50 w-[290px] bg-white rounded-[10px] shadow-[0_16px_40px_rgba(0,0,0,0.16)] border border-[#e2e8f0] p-3 flex flex-col gap-3 animate-fadeIn font-[family-name:Helvetica]"
                  >
                    {/* 1. Vistas y prototipos */}
                    <div className="flex flex-col gap-0.5">
                      <span className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                        Estilos y demos
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDesignSystemHover(false);
                          setCurrentView('design-system');
                        }}
                        className="w-full px-2 py-2 rounded-[6px] hover:bg-[#f8fafc] flex items-center justify-between text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Palette className="w-4 h-4 text-[#d50475]" />
                          <span className="text-[13px] font-medium text-black">Sistema de Diseño</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#94a3b8]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDesignSystemHover(false);
                          setIsCalificacionModalOpen(true);
                        }}
                        className="w-full px-2 py-2 rounded-[6px] hover:bg-[#f8fafc] flex items-center justify-between text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Star className="w-4 h-4 text-[#64748b]" />
                          <span className="text-[13px] font-medium text-black">Calificación (NPS)</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#94a3b8]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsLiveConsultationBannerActive(!isLiveConsultationBannerActive);
                        }}
                        className="w-full px-2 py-2 rounded-[6px] hover:bg-[#f8fafc] flex items-center justify-between text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <MessageSquare className={`w-4 h-4 ${isLiveConsultationBannerActive ? 'text-[#d50475]' : 'text-[#64748b]'}`} />
                          <span className="text-[13px] font-medium text-black">Chat en vivo</span>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                          isLiveConsultationBannerActive
                            ? 'bg-[#d50475] text-white'
                            : 'bg-[#f1f5f9] text-[#64748b]'
                        }`}>
                          {isLiveConsultationBannerActive ? 'On' : 'Off'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDesignSystemHover(false);
                          setVideoDoctorName('Dr. Bruno Peñas');
                          setVideoSpecialty('Medicina General · Ever Health');
                          setVideoReason('Primera consulta - Test');
                          setIsVideoConsultaActivaOpen(true);
                        }}
                        className="w-full px-2 py-2 rounded-[6px] hover:bg-[#f8fafc] flex items-center justify-between text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Video className="w-4 h-4 text-[#64748b]" />
                          <span className="text-[13px] font-medium text-black">Videoconsulta (Meet)</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#94a3b8]" />
                      </button>
                    </div>

                    <div className="border-t border-[#f1f5f9]" />

                    {/* 2. Anchura de páginas (Home defecto 800px, resto defecto 1200px) */}
                    <div className="flex flex-col gap-1.5 px-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                          {currentView === 'home' ? 'Anchura Home' : 'Anchura páginas'}
                        </span>
                        <span className="text-[10px] font-bold text-black">{activeWidth}px</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {([800, 1100, 1200, 1300] as const).map((w) => {
                          const active = activeWidth === w;
                          return (
                            <button
                              key={w}
                              type="button"
                              onClick={() => {
                                if (currentView === 'home') setHomeWidth(w);
                                else setContentWidth(w);
                              }}
                              className={`h-[30px] rounded-[6px] text-[12px] font-bold transition-colors cursor-pointer border ${
                                active
                                  ? 'bg-[#d50475] border-[#d50475] text-white'
                                  : 'bg-white border-[#e2e8f0] text-black hover:border-black'
                              }`}
                            >
                              {w}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-[#f1f5f9]" />

                    {/* 3. Versiones del portal */}
                    <div className="flex flex-col gap-1.5 px-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                        Versiones
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setIsDesignSystemHover(false)}
                          className="h-[30px] rounded-[6px] text-[12px] font-bold bg-[#d50475] border border-[#d50475] text-white cursor-pointer"
                          title="Versión 1 (Actual)"
                        >
                          V1
                        </button>
                        {(['v2', 'v3', 'v4'] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => {
                              window.location.href = `${import.meta.env.BASE_URL}${v}`;
                            }}
                            className="h-[30px] rounded-[6px] text-[12px] font-bold bg-white border border-[#e2e8f0] text-black hover:border-black transition-colors cursor-pointer uppercase"
                            title={`Ir a ${v.toUpperCase()}`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <LanguageSelector />
            </div>
          </div>
        </header>

        {/* Cinta Rosa Global de Consulta en Vivo Activa (Toggleable desde el icono del Sistema de Diseño) */}
        {isLiveConsultationBannerActive && (
          <aside
            aria-label="Aviso de consulta médica en curso"
            className="w-full bg-[#d50475] text-white px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 text-[13px] z-30 animate-fadeIn font-[family-name:Helvetica] shadow-sm sticky top-[56px]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              <MessageSquare className="w-4 h-4 shrink-0 text-white" />
              <p className="text-[12px] sm:text-[13px] text-white leading-tight">
                <strong className="font-bold">Tienes una consulta en este mismo momento</strong>
                <span className="hidden xl:inline"> · Dr. Bruno Peñas (Medicina General)</span>
                <span className="opacity-95"> · Iniciada a las 10:30 h (hace 8 min)</span>
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedChatDoctor('Dr. Bruno Peñas');
                  setChatDoctorSpecialty('Medicina General · Ever Health');
                  setChatConsultationReason('Consulta médica en vivo');
                  setIsChatActivoOpen(true);
                }}
                className="text-white font-semibold text-[11px] sm:text-[13px] uppercase tracking-wide hover:underline cursor-pointer select-none bg-transparent border-0 p-0"
              >
                ENTRAR A LA CONSULTA →
              </button>
              <button
                type="button"
                onClick={() => setIsLiveConsultationBannerActive(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white"
                title="Ocultar aviso de consulta"
                aria-label="Cerrar aviso de consulta"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        )}

        {/* Drawer Mobile de Navegación Lateral (cuando se pulsa la hamburguesa) */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-fadeIn"
              onClick={() => setMobileDrawerOpen(false)}
            />

            {/* Drawer Content */}
            <div className="relative w-[280px] max-w-[85vw] h-full bg-white shadow-2xl p-4 flex flex-col justify-between z-10 animate-slideInLeft overflow-y-auto custom-scrollbar-minimal">
              <div className="flex flex-col gap-4">
                {/* Header Logo + Close */}
                <div className="flex items-center justify-between pb-3 border-b border-[#f1f5f9]">
                  <img
                    src={logoSrc}
                    alt="EVER HEALTH"
                    onClick={() => {
                      setCurrentView('home');
                      setMobileDrawerOpen(false);
                    }}
                    className="h-[32px] w-auto cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="w-8 h-8 rounded-full hover:bg-[#f1f5f9] flex items-center justify-center text-black cursor-pointer"
                    aria-label="Cerrar menú"
                  >
                    <X className="w-5 h-5 text-black" />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('home');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'home'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <HomeIcon className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Inicio</span>
                  </button>

                  <hr className="border-[#e2e8f0] my-1" />

                  {/* Los 3 botones juntos solicitados por el usuario sin dropdown con iconos neutrales */}
                  <div className="flex flex-col gap-1.5 p-2 rounded-[8px] bg-[#f8fafc] border border-[#e2e8f0]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b] px-1">
                      Acciones rápidas
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        setIsVideoModalOpen(true);
                      }}
                      className="w-full h-[38px] px-2.5 rounded-[6px] bg-white border border-[#cbd5e1] hover:border-black flex items-center gap-2.5 text-[13px] font-medium text-black cursor-pointer shadow-2xs transition-colors"
                    >
                      <Video className="w-4 h-4 text-[#64748b] shrink-0" />
                      <span>Solicitar videoconsulta</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        setCurrentView('solicitar-chat');
                      }}
                      className="w-full h-[38px] px-2.5 rounded-[6px] bg-white border border-[#cbd5e1] hover:border-black flex items-center gap-2.5 text-[13px] font-medium text-black cursor-pointer shadow-2xs transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#64748b] shrink-0" />
                      <span>Solicitar chat</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        setIsBiometriaIntroModalOpen(true);
                      }}
                      className="w-full h-[38px] px-2.5 rounded-[6px] bg-white border border-[#cbd5e1] hover:border-black flex items-center gap-2.5 text-[13px] font-medium text-black cursor-pointer shadow-2xs transition-colors"
                    >
                      <ScanFace className="w-4 h-4 text-[#64748b] shrink-0" />
                      <span>Biometría facial</span>
                    </button>
                  </div>

                  <hr className="border-[#e2e8f0] my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('historial-consultas');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'historial-consultas'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <FileText className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Historial consultas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('historia-clinica');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'historia-clinica'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <FileSpreadsheet className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Historia clínica</span>
                  </button>

                  <hr className="border-[#e2e8f0] my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('familiares');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'familiares'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <Users className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Familiares</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('mascotas');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'mascotas'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <PawPrint className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Mascotas</span>
                  </button>

                  <hr className="border-[#e2e8f0] my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('design-system');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
                      currentView === 'design-system'
                        ? 'bg-[#f1f5f9] font-bold text-black'
                        : 'text-black hover:bg-[#f8fafc]'
                    }`}
                  >
                    <Palette className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Sistema de diseño</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setIsCalificacionModalOpen(true);
                    }}
                    className="w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] text-black hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <Star className="w-[18px] h-[18px] text-[#d50475]" />
                    <span>Calificar servicio (NPS)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setIsLiveConsultationBannerActive(!isLiveConsultationBannerActive);
                    }}
                    className="w-full h-[40px] px-3 rounded-[6px] flex items-center justify-between text-[14px] text-black hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="w-[18px] h-[18px] text-[#d50475]" />
                      <span>{isLiveConsultationBannerActive ? 'Ocultar chat en vivo' : 'Ver cuando hay un chat en vivo'}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      isLiveConsultationBannerActive ? 'bg-[#d50475] text-white' : 'bg-[#e2e8f0] text-[#475569]'
                    }`}>
                      {isLiveConsultationBannerActive ? 'Activo' : 'Simular'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setVideoDoctorName('Dr. Bruno Peñas');
                      setVideoSpecialty('Medicina General · Ever Health');
                      setVideoReason('Primera consulta - Test');
                      setIsVideoConsultaActivaOpen(true);
                    }}
                    className="w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] text-black hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <Video className="w-[18px] h-[18px] text-[#d50475]" />
                    <span>Videoconsulta (Google Meet)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setIsHelpCenterOpen(true);
                    }}
                    className="w-full h-[40px] px-3 rounded-[6px] flex items-center gap-2.5 text-[14px] text-black hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-[18px] h-[18px] text-[#64748b]" />
                    <span>Help Center & Soporte</span>
                  </button>
                </nav>
              </div>

              {/* Bottom user profile in drawer */}
              <div className="pt-4 border-t border-[#f1f5f9] flex flex-col gap-2">
                <div className="flex items-center gap-2.5 px-2">
                  <span className="w-8 h-8 rounded-[4px] bg-[#e2e8f0] text-black text-[12px] font-bold flex items-center justify-center shrink-0">
                    {initials}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] font-bold text-black truncate">{displayName}</span>
                    <span className="text-[11px] text-[#64748b]">Paciente activo</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('mi-perfil');
                      setMobileDrawerOpen(false);
                    }}
                    className="flex-1 h-[34px] px-2 rounded-[6px] border border-[#cbd5e1] hover:border-black text-[12px] font-bold text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748b]" />
                    <span>Ajustes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setIsLogoutModalOpen(true);
                    }}
                    className="h-[34px] px-3 rounded-[6px] border border-[#cbd5e1] hover:border-[#ef4444] text-[12px] font-bold text-[#ef4444] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-[#ef4444]" />
                    <span>Salir</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Body Content - Ancho unificado sin saltos ni animaciones de crecimiento */}
        <main
          style={
            {
              '--v1-content-max-width': `${contentWidth}px`,
              '--v1-home-max-width': `${homeWidth}px`,
            } as React.CSSProperties
          }
          className="flex-1 px-4 sm:px-8 pt-[24px] pb-[48px] flex justify-center items-start min-w-0"
        >
          <div
            style={{ maxWidth: `${activeWidth}px` }}
            className="w-full mx-auto subtle-fade"
          >
            {currentView === 'home' && (
              <EVR100Home
                userName={userName}
                onStartQuestionnaire={() => setCurrentView('cuestionario')}
                onStartBiometria={() => setIsBiometriaIntroModalOpen(true)}
                onOpenVideoModal={() => setIsVideoModalOpen(true)}
                onOpenChat={() => setCurrentView('solicitar-chat')}
              />
            )}

            {currentView === 'solicitar-chat' && (
              <SolicitarChat
                onOpenCalendarModal={(docName) => {
                  setSelectedChatDoctor(docName || 'Dr. Bruno Peñas');
                  setChatModalTab('agendar');
                  setIsChatModalOpen(true);
                }}
                onOpenNowModal={(docName) => {
                  setSelectedChatDoctor(docName || 'Dra. María Fernández');
                  setChatModalTab('ahora');
                  setIsChatModalOpen(true);
                }}
              />
            )}

            {currentView === 'historial-consultas' && (
              <HistorialConsultas
                onOpenVideoModal={() => {
                  setVideoDoctorName('Dr. Bruno Peñas');
                  setVideoSpecialty('Medicina General · Ever Health');
                  setVideoReason('Primera consulta - Test');
                  setIsVideoConsultaActivaOpen(true);
                }}
                onOpenChatModal={() => {
                  setSelectedChatDoctor('Dr. Bruno Peñas');
                  setIsChatActivoOpen(true);
                }}
                onOpenDocumentsModal={() => setIsDocsModalOpen(true)}
              />
            )}

            {currentView === 'historia-clinica' && (
              <HistoriaClinica
                onOpenDocumentsModal={() => setIsDocsModalOpen(true)}
              />
            )}

            {currentView === 'familiares' && (
              <Familiares autoOpenAddModal={triggerAddFamiliar} />
            )}

            {currentView === 'mascotas' && (
              <Mascotas autoOpenAddModal={triggerAddMascota} />
            )}

            {currentView === 'mi-perfil' && (
              <MiPerfil userName={userName} />
            )}

            {currentView !== 'home' &&
              currentView !== 'solicitar-chat' &&
              currentView !== 'historial-consultas' &&
              currentView !== 'historia-clinica' &&
              currentView !== 'familiares' &&
              currentView !== 'mascotas' &&
              currentView !== 'mi-perfil' && (
              <div className="py-16 text-center text-[#64748b] flex flex-col items-center justify-center gap-4">
                <p className="text-xl font-bold text-black">Sección: {currentView}</p>
                <p className="text-[14px]">Esta sección está conectada al flujo principal.</p>
                <button
                  type="button"
                  onClick={() => setCurrentView('home')}
                  className="px-6 py-2.5 bg-[#d50475] hover:bg-[#b00360] text-white rounded-[8px] font-bold text-[14px] cursor-pointer transition-colors"
                >
                  Volver al Inicio
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <ModalBiometria
        isOpen={isBiometriaIntroModalOpen}
        onClose={() => setIsBiometriaIntroModalOpen(false)}
        onStartProcess={() => {
          setIsBiometriaIntroModalOpen(false);
          setCurrentView('biometria');
        }}
      />

      {/* Modal de Calificación NPS */}
      <ModalCalificacion
        isOpen={isCalificacionModalOpen}
        onClose={() => setIsCalificacionModalOpen(false)}
        onSubmitRating={(rating) => {
          setToastMsg(`¡Muchas gracias por tu valoración (${rating}/10)! Tu opinión nos ayuda a mejorar.`);
        }}
      />

      <ModalVideoConsulta
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        onEnterSala={(specialty, doctor) => {
          setIsVideoModalOpen(false);
          setVideoDoctorName(doctor || 'Dr. Bruno Peñas');
          setVideoSpecialty(specialty ? `${specialty} · Ever Health` : 'Medicina General · Ever Health');
          setVideoReason('Primera consulta - Cita programada');
          setIsVideoConsultaActivaOpen(true);
        }}
      />

      <ModalSolicitarChat
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
        defaultTab={chatModalTab}
        doctorName={selectedChatDoctor}
        onStartImmediateChat={(payload) => {
          if (payload) {
            setSelectedChatDoctor(payload.doctorName);
            setChatDoctorSpecialty(payload.specialty);
            setChatConsultationReason(payload.reason);
          }
          setIsChatModalOpen(false);
          setIsChatActivoOpen(true);
        }}
      />

      <ModalDocumentos
        isOpen={isDocsModalOpen}
        onClose={() => setIsDocsModalOpen(false)}
      />

      <HelpCenter
        isOpen={isHelpCenterOpen}
        onClose={() => setIsHelpCenterOpen(false)}
      />

      {/* Modal Minimalista de Confirmación de Cierre de Sesión */}
      <LogoutConfirmModal
        isOpen={isLogoutModalOpen}
        onCancel={() => setIsLogoutModalOpen(false)}
        onConfirm={() => {
          setIsLogoutModalOpen(false);
          onLogout();
        }}
      />

      {/* Notificación Toast flotante en esquina inferior derecha tras finalizar consulta */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[9999] w-[360px] max-w-[calc(100vw-32px)] animate-fadeIn">
          <Toast
            variant="success"
            message={toastMsg}
            onClose={() => setToastMsg(null)}
          />
        </div>
      )}
    </div>
  );
};
