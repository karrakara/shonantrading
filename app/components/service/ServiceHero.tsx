import React from 'react';

export const ServiceHero: React.FC = () => {
  return (
    <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <img src="/img/photos/corporate-business--article--two-men-handshake--shaking-hands--outdoor-business-site--close-up-centered--professional-agreement--center--text-center-safe--6113x4075.jpeg" alt="ビジネス提携" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 text-center px-6 mt-16">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">事業内容</h1>
        <p className="text-white/80 max-w-xl mx-auto">Mobility & Logistics Solutions.<br />自動車の価値創造と、国境なき物流サービス。</p>
      </div>
    </div>
  );
};

