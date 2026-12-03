import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Settings,
  HelpCircle,
  Globe,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { EVR100Home } from '../components/EVR100Home';
import { HistorialConsultas } from '../components/HistorialConsultas';
import { HistoriaClinica } from '../components/HistoriaClinica';
import { Familiares } from '../components/Familiares';
import { Mascotas } from '../components/Mascotas';
import { MiPerfil } from '../components/MiPerfil';
import { SolicitarChat } from '../components/SolicitarChat';
import { CuestionarioMedico } from '../components/CuestionarioMedico';
import { Biometria } from '../components/Biometria';
import { ModalVideoConsulta } from '../components/ModalVideoConsulta';
import { ModalSolicitarChat } from '../components/ModalSolicitarChat';
import { ModalBiometria } from '../components/ModalBiometria';
import { ModalDocumentos } from '../components/ModalDocumentos';
import { HelpCenter } from '../components/HelpCenter';
import { LogoutConfirmModal } from '../design-system/molecules/LogoutConfirmModal';
import { Toast } from '../design-system/atoms/Toast';
import { VersionSwitcher } from '../VersionSwitcher';

type V4View =
  | 'home'
  | 'historial-consultas'
  | 'historia-clinica'
  | 'familiares'
  | 'mascotas'
  | 'mi-perfil'
  | 'solicitar-chat'
  | 'cuestionario'
  | 'biometria';

export const V4App: React.FC = () => {
  const [currentView, setCurrentView] = useState<V4View>('home');
  const [userName] = useState('Alejandro Navarro');
  const [language, setLanguage] = useState<'ES' | 'EN'>('ES');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isBiometriaIntroOpen, setIsBiometriaIntroOpen] = useState(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const logoSrc = `${import.meta.env.BASE_URL}assets/logo.png`;

  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'AN';

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const navigate = (view: V4View) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentView === 'cuestionario') {
    return (
      <CuestionarioMedico
        onBackToHome={() => navigate('home')}
        onFinish={() => {
          navigate('home');
          setToastMsg('Perfil médico actualizado correctamente.');
        }}
      />
    );
  }

  if (currentView === 'biometria') {
    return <Biometria onBackToHome={() => navigate('home')} />;
  }

  const navItems: { id: V4View; label: string }[] = [
    { id: 'home', label: 'Inicio' },
    { id: 'historial-consultas', label: 'Historial' },
    { id: 'historia-clinica', label: 'Historia clínica' },
    { id: 'familiares', label: 'Familiares' },
    { id: 'mascotas', label: 'Mascotas' },
  ];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col font-[family-name:Helvetica] text-black">
      {/* Top Navbar (Sin sidebar lateral: menú a la izquierda, usuario + avatar a la derecha) */}
      <header className="sticky top-0 z-40 w-full h-[64px] bg-white border-b border-[#e2e8f0] px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Izquierda: Logo + Navegación principal */}
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-9 h-9 rounded-[6px] hover:bg-[#f1f5f9] flex items-center justify-center text-black cursor-pointer shrink-0"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <img
            src={logoSrc}
            alt="EVER HEALTH"
            onClick={() => navigate('home')}
            className="h-[34px] sm:h-[38px] w-auto object-contain object-left cursor-pointer shrink-0"
          />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`h-[36px] px-3.5 rounded-[6px] text-[14px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#fdf2f8] text-[#d50475] font-bold'
                      : 'text-[#475569] hover:text-black hover:bg-[#f8fafc] font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Derecha: Icono estilos (versiones) + Nombre del usuario + Avatar con dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <VersionSwitcher
            currentVersion="v4"
            buttonClassName="w-9 h-9 rounded-[6px] hover:bg-[#f1f5f9] flex items-center justify-center text-black cursor-pointer"
          />

          <div className="relative" ref={userMenuRef}>
          <button
            type="button"
            onClick={() => setUserMenuOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={userMenuOpen}
            className="flex items-center gap-2.5 h-[40px] pl-3 pr-2 rounded-[8px] hover:bg-[#f8fafc] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline text-[14px] font-bold text-black">
              {userName}
            </span>
            <div className="w-8 h-8 rounded-full bg-[#0f172a] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#64748b] transition-transform duration-150 ${
                userMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {userMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+6px)] z-50 w-[240px] bg-white rounded-[10px] shadow-[0_16px_40px_rgba(0,0,0,0.14)] border border-[#e2e8f0] p-1.5 flex flex-col gap-0.5 animate-fadeIn"
            >
              <div className="px-3 py-2 border-b border-[#f1f5f9] sm:hidden">
                <span className="text-[13px] font-bold text-black block">{userName}</span>
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={() => navigate('mi-perfil')}
                className="w-full px-3 py-2.5 rounded-[6px] hover:bg-[#f8fafc] text-[13px] font-medium text-black flex items-center gap-2.5 cursor-pointer text-left"
              >
                <Settings className="w-4 h-4 text-[#64748b]" />
                <span>Configuración</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setUserMenuOpen(false);
                  setIsHelpCenterOpen(true);
                }}
                className="w-full px-3 py-2.5 rounded-[6px] hover:bg-[#f8fafc] text-[13px] font-medium text-black flex items-center gap-2.5 cursor-pointer text-left"
              >
                <HelpCircle className="w-4 h-4 text-[#64748b]" />
                <span>Help Center</span>
              </button>

              <div className="w-full px-3 py-2 rounded-[6px] flex items-center justify-between text-[13px] font-medium text-black">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#64748b]" />
                  <span>Idioma</span>
                </div>
                <div className="inline-flex rounded-[6px] bg-[#f1f5f9] p-0.5">
                  {(['ES', 'EN'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`px-2 py-0.5 rounded-[4px] text-[11px] font-bold cursor-pointer transition-colors ${
                        language === lang
                          ? 'bg-white text-black shadow-2xs'
                          : 'text-[#64748b] hover:text-black'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="my-1 border-t border-[#f1f5f9]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setUserMenuOpen(false);
                  setIsLogoutModalOpen(true);
                }}
                className="w-full px-3 py-2.5 rounded-[6px] hover:bg-[#fef2f2] text-[13px] font-bold text-[#dc2626] flex items-center gap-2.5 cursor-pointer text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar sesión</span>
              </button>
            </div>
          )}
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#e2e8f0] px-4 py-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`w-full px-3 py-2.5 rounded-[6px] text-left text-[14px] cursor-pointer ${
                  active
                    ? 'bg-[#fdf2f8] text-[#d50475] font-bold'
                    : 'text-black hover:bg-[#f8fafc] font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-8 pt-[24px] pb-[48px] flex justify-center items-start">
        {currentView === 'home' && (
          <EVR100Home
            userName={userName}
            onStartQuestionnaire={() => navigate('cuestionario')}
            onStartBiometria={() => setIsBiometriaIntroOpen(true)}
            onOpenVideoModal={() => setIsVideoModalOpen(true)}
            onOpenChat={() => navigate('solicitar-chat')}
          />
        )}

        {currentView === 'historial-consultas' && (
          <HistorialConsultas
            onOpenVideoModal={() => setIsVideoModalOpen(true)}
            onOpenChatModal={() => setIsChatModalOpen(true)}
            onOpenDocumentsModal={() => setIsDocsModalOpen(true)}
          />
        )}

        {currentView === 'historia-clinica' && (
          <HistoriaClinica
            onStartQuestionnaire={() => navigate('cuestionario')}
            onOpenBiometria={() => setIsBiometriaIntroOpen(true)}
            onOpenDocumentsModal={() => setIsDocsModalOpen(true)}
          />
        )}

        {currentView === 'familiares' && (
          <Familiares onOpenVideoModal={() => setIsVideoModalOpen(true)} />
        )}

        {currentView === 'mascotas' && (
          <Mascotas onOpenVideoModal={() => setIsVideoModalOpen(true)} />
        )}

        {currentView === 'mi-perfil' && <MiPerfil userName={userName} />}

        {currentView === 'solicitar-chat' && (
          <SolicitarChat
            onOpenCalendarModal={() => setIsChatModalOpen(true)}
            onOpenNowModal={() => setIsChatModalOpen(true)}
          />
        )}
      </main>

      {/* Modales reutilizados de V1 */}
      <ModalVideoConsulta
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

      <ModalSolicitarChat
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
      />

      <ModalBiometria
        isOpen={isBiometriaIntroOpen}
        onClose={() => setIsBiometriaIntroOpen(false)}
        onStartProcess={() => {
          setIsBiometriaIntroOpen(false);
          navigate('biometria');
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

      <LogoutConfirmModal
        isOpen={isLogoutModalOpen}
        onCancel={() => setIsLogoutModalOpen(false)}
        onConfirm={() => {
          setIsLogoutModalOpen(false);
          setToastMsg('Sesión cerrada correctamente (demo V4).');
        }}
      />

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
