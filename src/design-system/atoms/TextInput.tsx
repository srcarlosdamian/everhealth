import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: React.ReactNode;
  mono?: boolean;
  containerClassName?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  leftIcon,
  mono = false,
  containerClassName = '',
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label className="text-[13px] font-medium text-[#171717] leading-tight">
          {label}
        </label>
      )}
      <div className="relative w-full">
        {leftIcon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525252] pointer-events-none flex items-center justify-center">
            {leftIcon}
          </span>
        )}
        <input
          type="text"
          {...props}
          className={`w-full h-[46px] ${
            leftIcon ? 'pl-11 pr-4' : 'px-4'
          } rounded-[10px] border border-[#e5e5e5] bg-white text-[14px] ${
            mono ? 'font-mono' : 'font-normal'
          } text-[#171717] placeholder:text-[#737373] focus:outline-none focus:border-[#171717] transition-colors ${className}`}
        />
      </div>
    </div>
  );
};
