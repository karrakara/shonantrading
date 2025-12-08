import React from 'react';

export const BuyingHero: React.FC = () => {
  return (
    <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <img src="/img/photos/automotive-dealership--hero--multiple-white-pickup-trucks-suvs--parked--outdoor-parking-lot--diagonal-line-of-cars-with-sunset-glow--hopeful-warm-professional--foreground-midground-cars--text-left-safe--6000x4000.jpeg" alt="車両展示場" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 text-center px-6 mt-16">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">自動車買取サービス</h1>
        <p className="text-white/80 max-w-xl mx-auto">国内相場にとらわれないグローバル査定。<br />欧州車・旧車・過走行車の高価買取ならお任せください。</p>
      </div>
    </div>
  );
};

