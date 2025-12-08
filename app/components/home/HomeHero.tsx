import React from 'react';
import { MapPin, Ship } from 'lucide-react';
import { Button } from '../shared/Button';
import { Reveal } from '../shared/Reveal';
import Link from 'next/link';

export const HomeHero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-60">
        <img
          src="/img/photos/automotive-dealership--hero--multiple-white-pickup-trucks-suvs--parked--outdoor-parking-lot--diagonal-line-of-cars-with-sunset-glow--hopeful-warm-professional--foreground-midground-cars--text-left-safe--6000x4000.jpeg"
          alt="複数の車両が並ぶ屋外駐車場"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <Reveal>
          <div className="flex items-center space-x-2 mb-6">
            <MapPin className="text-red-500 w-4 h-4" />
            <span className="text-white text-xs font-bold tracking-widest uppercase bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
              千葉・柏から世界へ
            </span>
            <span className="text-white text-xs font-bold tracking-widest uppercase bg-red-600 px-3 py-1 rounded-full">
              欧州車・旧車専門
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] mb-8">
            その愛車を、<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">世界は待っている。</span>
          </h1>

          <div className="border-l-4 border-red-600 pl-6 mb-10">
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
              年式が古い、走行距離が多い。<br />
              国内で諦めかけたその価値を、輸出のプロが再評価します。<br />
              Shonan Tradingは、国境を越える「高価買取」と「輸出代行」のスペシャリストです。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/buying">
              <Button>無料査定を依頼する</Button>
            </Link>
            <Link href="/export">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black" icon={Ship}>
                輸出・引越しの相談
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Decorative Scroll */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-white text-xs tracking-widest mb-2">SCROLL</span>
        <div className="w-[1px] h-12 bg-white/30"></div>
      </div>
    </section>
  );
};

