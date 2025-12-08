import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LineIcon } from './LineIcon';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'ghost' | 'line';
  className?: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  href,
  icon: Icon,
}) => {
  const baseStyle = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 ease-out transform hover:-translate-y-1 relative overflow-hidden group";

  const variants = {
    primary: "bg-red-600 text-white hover:shadow-red-500/30 border border-transparent",
    secondary: "bg-black text-white hover:bg-gray-800",
    outline: "border-2 border-black text-black hover:bg-black hover:text-white bg-transparent",
    white: "bg-white text-black hover:bg-gray-100 border border-gray-200",
    ghost: "bg-transparent text-slate-600 hover:text-red-600 px-4",
    line: "bg-[#06C755] text-white hover:shadow-[#06C755]/30 hover:bg-[#05b34c]"
  };

  const Component = href ? 'a' : 'button';

  // lineバリアントの場合はアイコンを白色にする
  const iconStyle = variant === 'line' ? "mr-2 w-5 h-5 [&>svg]:fill-white" : "mr-2 w-5 h-5";

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center">
        {Icon && <span className={iconStyle}><Icon className="w-full h-full" /></span>}
        {children}
        {!Icon && variant !== 'line' && <ArrowRight className="ml-2 w-4 h-4" />}
      </span>
    </Component>
  );
};

