import React from 'react';

export const ExportHero: React.FC = () => {
  return (
    <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <img src="/img/photos/shipping-logistics--hero--shipping-port-container-terminal--port-operations-at-night--commercial-shipping-port--aerial-top-down-view--busy-industrial-global--left-half-dominant--text-right-safe--3992x2242.jpeg" alt="コンテナターミナル" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 text-center px-6 mt-16">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">輸出・引越し代行</h1>
        <p className="text-white/80 max-w-xl mx-auto">あなたの大切な荷物を、世界の港へ。<br />複雑なコンテナ輸出をワンストップでサポート。</p>
      </div>
    </div>
  );
};

