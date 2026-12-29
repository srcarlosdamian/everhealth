import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronRight,
  Video,
  MessageSquare,
  ScanFace,
  Plus,
} from 'lucide-react';
import { AvailableDoctorsRow } from '../design-system/molecules/AvailableDoctorsRow';
import { ActionMenu } from '../design-system/molecules/ActionMenu';
import { PaginationEvents } from '../design-system/molecules/PaginationEvents';

interface EVR100HomeProps {
  userName: string;
  onStartQuestionnaire: () => void;
  onStartBiometria?: () => void;
  onOpenVideoModal: () => void;
  onOpenChat: () => void;
}

interface Consultation {
  id: string;
  timeStr: string;
  timeSub: string;
  title: string;
  details: string;
  actionText: string;
  isActive: boolean;
}

const CONSULTATIONS: Consultation[] = [
  {
    id: '1',
    timeStr: 'Hoy · 16:00',
    timeSub: 'En 10 min',
    title: 'Video consulta · En espera',
    details: 'Dr. Pérez · Paciente · Medicina general',
    actionText: 'ENTRAR A LA SALA',
    isActive: true,
  },
  {
    id: '2',
    timeStr: 'Mañana · 11:30',
    timeSub: 'Confirmada',
    title: 'Consulta dermatológica · Confirmada',
    details: 'Dra. Carmen Morales · Dermatología',
    actionText: 'NO DISPONIBLE',
    isActive: false,
  },
  {
    id: '3',
    timeStr: 'Jue 17 · 18:00',
    timeSub: 'Programada',
    title: 'Consulta nutricional · Confirmada',
    details: 'Dra. Carmen Morales · Nutrición',
    actionText: 'NO DISPONIBLE',
    isActive: false,
  },
  {
    id: '4',
    timeStr: 'Lun 21 · 10:00',
    timeSub: 'Programada',
    title: 'Consulta psicológica · Confirmada',
    details: 'Lic. Roberto Silva · Psicología',
    actionText: 'NO DISPONIBLE',
    isActive: false,
  },
  {
    id: '5',
    timeStr: 'Mié 23 · 12:30',
    timeSub: 'Programada',
    title: 'Revisión médica · Confirmada',
    details: 'Dr. Alejandro Fuentes · Medicina interna',
    actionText: 'NO DISPONIBLE',
    isActive: false,
  },
];

export const EVR100Home: React.FC<EVR100HomeProps> = ({
  userName,
  onStartQuestionnaire,
  onStartBiometria,
  onOpenVideoModal,
  onOpenChat,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [solicitaDropdownOpen, setSolicitaDropdownOpen] = useState(false);
  const solicitaDropdownRef = useRef<HTMLDivElement>(null);

  const displayName = userName.trim() || 'Alejandro Navarro';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (solicitaDropdownRef.current && !solicitaDropdownRef.current.contains(event.target as Node)) {
        setSolicitaDropdownOpen(false);
      }
    };
    if (solicitaDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [solicitaDropdownOpen]);

  const visibleConsultations = showAll ? CONSULTATIONS.slice(0, 5) : CONSULTATIONS.slice(0, 1);

  return (
    <div className="w-full max-w-[800px] mx-auto flex flex-col gap-[20px]">
      {/* Title editorial V3 */}
      <div className="flex flex-col gap-1">
        <span className="eh-mono text-[11px] font-medium uppercase text-[#525252] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d50475]" />
          PORTAL DEL PACIENTE
        </span>
        <h1 className="eh-serif text-[34px] sm:text-[40px] leading-[1.08] font-normal text-[#171717]">
          Bienvenido, <span className="text-[#d50475]">{displayName}</span>
        </h1>
      </div>

      {/* Card 1: Empieza tu historial médico (Bloque oscuro neutro con bordes redondeados) */}
      <section className="w-full bg-[#171717] text-white rounded-[14px] p-6 sm:p-[30px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-[6px] flex-1 min-w-0">
          <h2 className="eh-serif text-[26px] leading-[1.15] font-normal text-white">
            Empieza tu historial médico
          </h2>
          <p className="text-[14px] leading-[22px] text-white/75 font-normal">
            Completa el formulario para conocer tu historial.
          </p>

          <div className="flex items-center gap-3 mt-[8px] max-w-[340px]">
            <div className="flex-1 h-[5px] bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-[#d50475] rounded-full w-[10%]" />
            </div>
            <span className="eh-mono text-[11px] text-white/80">10%</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-[10px] shrink-0 self-center md:self-auto w-full md:w-auto">
          <button
            type="button"
            onClick={onStartQuestionnaire}
            className="w-full md:w-auto h-[44px] px-5 rounded-[10px] bg-white hover:bg-[#f5f5f5] text-[#171717] text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Completa tu perfil médico</span>
            <ChevronRight className="w-4 h-4 text-[#171717] shrink-0" />
          </button>
        </div>
      </section>

      {/* Card 2: Atención inmediata */}
      <section className="w-full bg-white rounded-[14px] p-5 sm:p-[28px] flex flex-col gap-[18px]">
        <div className="flex flex-col gap-[4px]">
          <span className="eh-mono text-[11px] uppercase text-[#525252] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d50475]" />
            ATENCIÓN INMEDIATA
          </span>
          <h2 className="eh-serif text-[26px] leading-[1.15] font-normal text-[#171717]">
            Atención inmediata
          </h2>
          <p className="text-[14px] leading-[22px] text-[#525252] font-normal">
            Nuestros doctores están en línea y listos para resolver tus dudas de salud en este momento.
          </p>
        </div>

        <div className="w-full border-t border-[#e5e5e5]" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <AvailableDoctorsRow />

          {/* Action CTA Dropdown (Desktop) */}
          <div className="hidden md:block relative shrink-0" ref={solicitaDropdownRef}>
            <button
              type="button"
              onClick={() => setSolicitaDropdownOpen(!solicitaDropdownOpen)}
              className="h-[44px] px-5 rounded-[10px] bg-[#d50475] hover:bg-[#b80364] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-white shrink-0" />
              <span>Solicita una cita</span>
            </button>

            {solicitaDropdownOpen && (
              <ActionMenu
                variant="solicitar-cita"
                onClose={() => setSolicitaDropdownOpen(false)}
                className="absolute right-0 top-[calc(100%+6px)] z-50 min-w-[225px] w-auto shadow-xl rounded-[12px]"
                items={[
                  {
                    id: 'video',
                    label: 'VIDEOCONSULTA',
                    icon: <Video className="w-[20px] h-[20px]" />,
                    onClick: () => {
                      setSolicitaDropdownOpen(false);
                      onOpenVideoModal();
                    },
                  },
                  {
                    id: 'chat',
                    label: 'CHAT MÉDICO',
                    icon: <MessageSquare className="w-[20px] h-[20px]" />,
                    onClick: () => {
                      setSolicitaDropdownOpen(false);
                      onOpenChat();
                    },
                  },
                ]}
              />
            )}
          </div>
        </div>

        {/* Versión Mobile */}
        <div className="flex md:hidden flex-col gap-2 w-full pt-1">
          <button
            type="button"
            onClick={onOpenVideoModal}
            className="w-full h-[44px] px-4 rounded-[10px] bg-[#d50475] hover:bg-[#b80364] text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Video className="w-4 h-4 text-white shrink-0" />
            <span>Solicitar videoconsulta</span>
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="w-full h-[44px] px-4 rounded-[10px] bg-[#171717] text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-white shrink-0" />
            <span>Solicitar chat</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (onStartBiometria) onStartBiometria();
            }}
            className="w-full h-[44px] px-4 rounded-[10px] bg-[#f5f5f5] text-[#171717] text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ScanFace className="w-4 h-4 text-[#525252] shrink-0" />
            <span>Biometría facial</span>
          </button>
        </div>
      </section>

      {/* Card 3: Escaneo biométrico */}
      <section className="hidden md:flex w-full bg-white rounded-[14px] p-5 sm:p-[28px] flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-[4px] min-w-0 flex-1">
          <h2 className="eh-serif text-[25px] leading-[1.15] font-normal text-[#171717]">
            Escaneo biométrico
          </h2>
          <p className="text-[14px] leading-[22px] text-[#525252] font-normal">
            Mide tus signos vitales y pulso en segundos usando la cámara.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onStartBiometria) onStartBiometria();
          }}
          className="h-[44px] px-5 rounded-[10px] bg-[#f5f5f5] hover:bg-[#171717] hover:text-white text-[#171717] text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <ScanFace className="w-4 h-4 text-[#d50475] shrink-0" />
          <span>Iniciar escaneo</span>
        </button>
      </section>

      {/* Card 4: Próximas consultas */}
      <section className="w-full bg-white rounded-[14px] p-6 sm:p-[28px] flex flex-col transition-all">
        <div className="w-full flex items-center justify-between pb-[14px] border-b border-[#e5e5e5]">
          <h2 className="eh-serif text-[25px] leading-[1.15] font-normal text-[#171717]">
            Próximas consultas
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-[#f5f5f5]">
          {visibleConsultations.map((item) => (
            <div
              key={item.id}
              className="py-[16px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex flex-col sm:w-[140px] shrink-0">
                <span className="text-[15px] leading-[22px] font-semibold text-[#171717]">
                  {item.timeStr}
                </span>
                <span className="eh-mono text-[11px] uppercase text-[#525252] mt-0.5">
                  {item.timeSub}
                </span>
              </div>

              <div className="flex flex-col flex-1">
                <span className="text-[15px] leading-[22px] font-semibold text-[#171717]">
                  {item.title}
                </span>
                <span className="text-[13px] leading-[18px] text-[#525252]">
                  {item.details}
                </span>
              </div>

              {item.isActive ? (
                <button
                  type="button"
                  onClick={onOpenVideoModal}
                  className="h-[44px] px-5 rounded-[10px] bg-[#171717] hover:bg-[#262626] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <Video className="w-4 h-4 text-[#d50475] shrink-0" />
                  <span>Entrar a la sala</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Activo 15 minutos antes de la cita"
                  className="h-[44px] px-5 rounded-[10px] bg-[#f5f5f5] text-[#a3a3a3] text-[13px] font-semibold flex items-center gap-2 cursor-not-allowed shrink-0"
                >
                  <Video className="w-4 h-4 text-[#a3a3a3] shrink-0" />
                  <span>{item.actionText}</span>
                </button>
              )}
            </div>
          ))}
        </div>

        <PaginationEvents
          visibleCount={visibleConsultations.length}
          totalCount={CONSULTATIONS.length}
          isExpanded={showAll}
          onToggle={() => setShowAll(!showAll)}
        />
      </section>
    </div>
  );
};
