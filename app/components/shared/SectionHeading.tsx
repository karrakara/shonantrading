import React from 'react';

interface SectionHeadingProps {
  sub: string;
  title: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sub,
  title,
  align = 'left',
  dark = false,
}) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <span className={`block text-xs font-bold tracking-[0.2em] mb-3 uppercase ${dark ? 'text-red-400' : 'text-red-600'}`}>
      {sub}
    </span>
    <h2 className={`text-3xl md:text-5xl font-serif font-light leading-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title.split('\n').map((t, i) => (
        <span key={i} className="block">{t}</span>
      ))}
    </h2>
    <div className={`w-16 h-1 mt-6 ${dark ? 'bg-red-500' : 'bg-red-600'} ${align === 'center' ? 'mx-auto' : ''}`}></div>
  </div>
);

