import React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'primary-blocked'
  | 'secondary'
  | 'outline'
  | 'inactive'
  | 'destructive'
  | 'consulta-primary'
  | 'consulta-secondary'
  | 'consulta-outline'
  | 'consulta-inactive'
  | 'modal-primary'
  | 'modal-outline'
  | 'pill-primary'
  | 'pill-outline'
  | 'pill-purple'
  | 'ghost';

export type ButtonSize = 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLocked?: boolean;
  tooltipText?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLocked = false,
  tooltipText,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const isInactive = isLocked || disabled || variant === 'inactive' || variant === 'consulta-inactive' || variant === 'primary-blocked';
  const isSmall = size === 'sm';
  // Prototipo: los botones primarios "bloqueados" informan (estilo + tooltip) pero siguen permitiendo avanzar
  const isSoftBlocked =
    variant === 'primary-blocked' ||
    ((isLocked || disabled) && (variant === 'primary' || variant === 'modal-primary'));
  // El mensaje de "15 minutos antes" solo aplica a botones de cita (variantes inactive)
  const isScheduleLocked = variant === 'inactive' || variant === 'consulta-inactive';
  const defaultTooltip = isScheduleLocked ? 'Activo 15 minutos antes' : undefined;
  const label = tooltipText || defaultTooltip;

  const getStyles = () => {
    // Si es primario bloqueado (ej. formulario con campos obligatorios vacíos)
    if (variant === 'primary-blocked' || (isInactive && (variant === 'primary' || variant === 'modal-primary'))) {
      return isSmall
        ? 'h-[34px] px-3.5 rounded-[8px] bg-[#d4d4d4] text-[#525252] text-[12px] font-semibold uppercase cursor-pointer shadow-none select-none'
        : 'h-[42px] px-5 rounded-[10px] bg-[#d4d4d4] text-[#525252] text-[13px] font-semibold uppercase cursor-pointer shadow-none select-none';
    }

    if (isInactive) {
      return isSmall
        ? 'h-[34px] px-3.5 rounded-[8px] border border-[#d4d4d4] bg-transparent text-[#a3a3a3] text-[12px] font-semibold uppercase cursor-not-allowed'
        : 'h-[42px] px-5 rounded-[10px] border border-[#d4d4d4] bg-transparent text-[#a3a3a3] text-[13px] font-semibold uppercase cursor-not-allowed';
    }

    switch (variant) {
      case 'primary':
      case 'consulta-primary':
      case 'pill-primary':
      case 'modal-primary':
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] bg-[#d50475] hover:bg-[#b80364] active:bg-[#9d174d] text-white text-[12px] font-semibold uppercase border border-transparent'
          : 'h-[42px] px-5 rounded-[10px] bg-[#d50475] hover:bg-[#b80364] active:bg-[#9d174d] text-white text-[13px] font-semibold uppercase border border-transparent';
      case 'secondary':
      case 'consulta-secondary':
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] bg-[#f5f5f5] hover:bg-[#171717] hover:text-white text-[#171717] text-[12px] font-semibold uppercase transition-colors'
          : 'h-[42px] px-5 rounded-[10px] bg-[#f5f5f5] hover:bg-[#171717] hover:text-white text-[#171717] text-[13px] font-semibold uppercase transition-colors';
      case 'outline':
      case 'consulta-outline':
      case 'pill-outline':
      case 'pill-purple':
      case 'modal-outline':
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] border border-[#d4d4d4] hover:border-[#171717] bg-white hover:bg-[#fafafa] text-[#171717] text-[12px] font-semibold uppercase'
          : 'h-[42px] px-5 rounded-[10px] border border-[#d4d4d4] hover:border-[#171717] bg-white hover:bg-[#fafafa] text-[#171717] text-[13px] font-semibold uppercase';
      case 'destructive':
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] bg-[#dc2626] hover:bg-[#b91c1c] text-white text-[12px] font-semibold uppercase'
          : 'h-[42px] px-5 rounded-[10px] bg-[#dc2626] hover:bg-[#b91c1c] text-white text-[13px] font-semibold uppercase';
      case 'consulta-inactive':
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] border border-[#d4d4d4] bg-transparent text-[#a3a3a3] text-[12px] font-semibold uppercase cursor-not-allowed'
          : 'h-[42px] px-5 rounded-[10px] border border-[#d4d4d4] bg-transparent text-[#a3a3a3] text-[13px] font-semibold uppercase cursor-not-allowed';
      case 'ghost':
        return isSmall
          ? 'h-[30px] px-2.5 rounded-[8px] bg-transparent hover:bg-[#f5f5f5] text-[#171717] text-[12px] font-semibold uppercase border-0'
          : 'px-3 py-1.5 rounded-[8px] bg-transparent hover:bg-[#f5f5f5] text-[#171717] text-[13px] font-medium border-0';
      default:
        return isSmall
          ? 'h-[34px] px-3.5 rounded-[8px] bg-[#d50475] text-white text-[12px] font-semibold uppercase'
          : 'h-[42px] px-5 rounded-[10px] bg-[#d50475] text-white text-[13px] font-semibold uppercase';
    }
  };

  const buttonElement = (
    <button
      type="button"
      {...props}
      disabled={isInactive && !isSoftBlocked}
      aria-disabled={isSoftBlocked || undefined}
            className={`inline-flex items-center justify-center gap-[8px] transition-colors cursor-pointer select-none whitespace-nowrap ${getStyles()} ${className}`}
    >
      {children}
    </button>
  );

  if (label) {
    return (
      <div className="relative group inline-flex shrink-0">
        {buttonElement}
        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-150 bg-[#0f172a] text-white text-[13px] font-medium px-3 py-1.5 rounded-[6px] shadow-lg whitespace-nowrap z-30 select-none">
          {label}
        </span>
      </div>
    );
  }

  return buttonElement;
};
