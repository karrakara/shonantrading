import React from 'react';

export const ContactHero: React.FC = () => {
  return (
    <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="relative z-10 text-center px-6 mt-16">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">お問い合わせ</h1>
        <p className="text-white/80">お気軽にご相談ください。</p>
      </div>
    </div>
  );
};

