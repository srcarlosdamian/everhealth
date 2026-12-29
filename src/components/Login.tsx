import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Checkbox } from '../design-system/atoms/Checkbox';

interface LoginProps {
  onLogin: (email: string) => void;
  onBypassToHome?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBypassToHome }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email || 'usuario@everhealth.com');
  };

  const heroSrc = `${import.meta.env.BASE_URL}assets/v3-login-hero.jpg`;
  const logoSrc = `${import.meta.env.BASE_URL}assets/logo.png`;

  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] flex items-center justify-center">
      {/* Estructura V3: 2 columnas limpias sobre fondo gris neutro */}
      <div className="w-full max-w-[1360px] min-h-screen lg:min-h-[900px] flex flex-col lg:flex-row items-center justify-center px-6 sm:px-12 lg:px-[64px] py-10 lg:py-[64px] gap-8 lg:gap-[48px]">
        
        {/* Izquierda: Imagen V3 limpia con bordes más redondeados */}
        <div
          onClick={onBypassToHome}
          className="w-full max-w-[660px] lg:w-[640px] h-[380px] sm:h-[520px] lg:h-[700px] shrink-0 rounded-[16px] overflow-hidden cursor-pointer select-none"
        >
          <img
            src={heroSrc}
            alt="Bienvenida a Ever Health"
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Derecha: Tarjeta blanca minimalista editorial (grises neutros + rosa + negro) */}
        <div className="w-full max-w-[500px] lg:w-[500px] bg-white rounded-[16px] p-6 sm:p-11 flex flex-col shrink-0">
          {/* Logo original */}
          <div className="mb-[32px]">
            <img
              src={logoSrc}
              alt="EVER HEALTH"
              className="w-[230px] sm:w-[260px] h-auto object-contain object-left"
            />
          </div>

          {/* Heading Group editorial */}
          <div className="flex flex-col gap-[10px] mb-[30px]">
            <span className="eh-mono text-[11px] font-medium uppercase text-[#525252] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d50475]" />
              INICIA SESIÓN
            </span>
            <h1 className="eh-serif text-[36px] sm:text-[42px] leading-[1.08] font-normal text-[#171717]">
              Te damos la bienvenida a tu{' '}
              <span className="text-[#d50475]">portal de salud</span>
            </h1>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="flex flex-col gap-[6px] mb-[20px]">
              <label
                htmlFor="correo"
                className="text-[13px] font-medium text-[#171717]"
              >
                Correo
              </label>
              <input
                id="correo"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ingresa tu correo"
                className="w-full h-[48px] px-4 bg-[#f5f5f5] border-0 rounded-[10px] text-[14px] text-[#171717] placeholder:text-[#737373] focus:outline-none focus:ring-1 focus:ring-[#171717] focus:bg-white transition-all"
              />
            </div>

            <div className="flex flex-col gap-[6px] mb-[20px]">
              <label
                htmlFor="password"
                className="text-[13px] font-medium text-[#171717]"
              >
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                className="w-full h-[48px] px-4 bg-[#f5f5f5] border-0 rounded-[10px] text-[14px] text-[#171717] placeholder:text-[#737373] focus:outline-none focus:ring-1 focus:ring-[#171717] focus:bg-white transition-all"
              />
            </div>

            <div className="flex items-center mb-[24px] h-[24px]">
              <Checkbox
                checked={rememberMe}
                onChange={setRememberMe}
                size="md"
                label={<span className="text-[14px] leading-[20px] font-normal text-[#525252]">Recuerdame</span>}
              />
            </div>

            <button
              type="submit"
              className="w-full h-[48px] text-[14px] font-semibold rounded-[10px] bg-[#171717] hover:bg-[#262626] text-white transition-colors flex items-center justify-center gap-2 mb-[24px] cursor-pointer"
            >
              <span>Iniciar sesión</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-[18px] h-[20px]">
              <button
                type="button"
                onClick={() => onLogin(email || 'usuario@everhealth.com')}
                className="text-[13px] leading-[20px] font-medium text-[#171717] hover:text-[#d50475] transition-colors cursor-pointer"
              >
                Recuperar contraseña
              </button>
              <button
                type="button"
                onClick={() => onLogin(email || 'usuario@everhealth.com')}
                className="text-[13px] leading-[20px] font-medium text-[#171717] hover:text-[#d50475] transition-colors cursor-pointer"
              >
                Aviso privacidad
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};
