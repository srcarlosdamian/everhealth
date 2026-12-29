import React, { useState } from 'react';
import { useEscapeClose } from '../design-system/useEscapeClose';
import { X } from 'lucide-react';
import { SegmentedToggle } from '../design-system/atoms/SegmentedToggle';
import { Checkbox } from '../design-system/atoms/Checkbox';
import { Button } from '../design-system/atoms/Button';

interface ModalGinecologiaProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ModalGinecologia: React.FC<ModalGinecologiaProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [selectedPatologias, setSelectedPatologias] = useState<string[]>([]);
  const [embarazada, setEmbarazada] = useState<'si' | 'no'>('no');
  const [aborto, setAborto] = useState<'si' | 'no'>('no');
  const [hijos, setHijos] = useState<'si' | 'no'>('si');

  useEscapeClose(isOpen, onClose);

  if (!isOpen) return null;

  const patologias = [
    { title: 'Mastitis', desc: 'Inflamación del tejido mamario' },
    { title: 'Mastopatía fibroquística', desc: 'Alteración benigna común' },
    { title: 'Mioma uterino', desc: 'Tumor benigno en miometrio' },
    { title: 'Endometriosis', desc: 'Presencia extrauterina' },
    { title: 'Candidiasis vaginal', desc: 'Infección micótica frecuente' },
    { title: 'Otras vaginitis', desc: 'Vaginosis, atróficas u otras' },
    { title: 'SOP (Ovario poliquístico)', desc: 'Desbalance hormonal / metabólico' },
  ];

  const togglePatologia = (title: string) => {
    setSelectedPatologias((prev) =>
      prev.includes(title) ? prev.filter((p) => p !== title) : [...prev, title]
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn bg-black/50 backdrop-blur-xs p-4 overflow-y-auto custom-scrollbar-minimal font-[family-name:Helvetica]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[720px] bg-white rounded-[14px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-[#e2e8f0] p-6 sm:p-[28px] my-8 flex flex-col gap-[24px] max-h-[90vh] overflow-y-auto custom-scrollbar-minimal cursor-default animate-scaleUp"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#f1f5f9]">
          <h2 className="text-[20px] sm:text-[22px] font-normal text-black tracking-tight leading-snug">
            Ginecología
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#f1f5f9] flex items-center justify-center text-[#64748b] hover:text-black transition-colors cursor-pointer shrink-0"
            title="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Descripción de contexto */}
        <p className="text-[13.5px] leading-[20px] text-[#64748b] -mt-2">
          Selecciona las patologías y antecedentes ginecológicos para actualizar la historia clínica.
        </p>

        {/* Patologías Section - Checkbox rosa CTA, contenedor cuadrado (rounded-none), borde gris claro y fondo sutil gris 50 */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-normal text-black">Patologías</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {patologias.map((item) => {
              const isChecked = selectedPatologias.includes(item.title);
              return (
                <div
                  key={item.title}
                  onClick={() => togglePatologia(item.title)}
                  className={`p-3 rounded-none border flex items-start gap-3 cursor-pointer transition-colors ${
                    isChecked
                      ? 'border-[#cbd5e1] bg-[#f8fafc]'
                      : 'border-[#e2e8f0] hover:bg-[#f8fafc] hover:border-[#cbd5e1] bg-white'
                  }`}
                >
                  <Checkbox checked={isChecked} size="sm" className="mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-black">{item.title}</span>
                    <span className="text-[12px] text-[#64748b]">{item.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Antecedentes Section - Con SegmentedToggle gris reutilizable y contenedores cuadrados */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-normal text-black">Antecedentes</h3>
          <div className="flex flex-col gap-3">
            
            {/* Pregunta 1 */}
            <div className="p-3.5 rounded-none border border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-black">¿Has estado embarazada alguna vez?</span>
                <span className="text-[12px] text-[#64748b]">Incluye partos a término, prematuros y abortos</span>
              </div>
              <SegmentedToggle
                value={embarazada}
                onChange={(val) => setEmbarazada(val as 'si' | 'no')}
              />
            </div>

            {/* Pregunta 2 */}
            <div className="p-3.5 rounded-none border border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-black">¿Has tenido algún aborto?</span>
                <span className="text-[12px] text-[#64748b]">Ya sea de carácter espontáneo, retenido o terapéutico</span>
              </div>
              <SegmentedToggle
                value={aborto}
                onChange={(val) => setAborto(val as 'si' | 'no')}
              />
            </div>

            {/* Pregunta 3 */}
            <div className="p-3.5 rounded-none border border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-black">¿Tienes hijos vivos actualmente?</span>
                <span className="text-[12px] text-[#64748b]">Partos vaginales y/o cesáreas.</span>
              </div>
              <SegmentedToggle
                value={hijos}
                onChange={(val) => setHijos(val as 'si' | 'no')}
              />
            </div>

          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end items-center gap-3 pt-3 border-t border-[#e2e8f0]">
          <Button
            variant="outline"
            type="button"
            onClick={onClose}
          >
            DESCARTAR
          </Button>
          <Button
            variant="primary"
            type="button"
            onClick={onConfirm}
          >
            CONFIRMAR
          </Button>
        </div>

      </div>
    </div>
  );
};
