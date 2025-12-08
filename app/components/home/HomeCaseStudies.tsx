import React from 'react';
import Link from 'next/link';
import { Reveal } from '../shared/Reveal';
import { SectionHeading } from '../shared/SectionHeading';
import { Button } from '../shared/Button';

export const HomeCaseStudies: React.FC = () => {
  const caseStudies = [
    {
      name: "BMW 3シリーズ",
      price: "450,000",
      year: "2012年",
      distance: "112,000km",
      img: "/img/photos/automotive-luxury-performance--article--sports-car-rear-quarter-panel--static-display--indoor-car-show--close-up-shallow-depth-of-field--sleek-sophisticated--left-center--text-right-safe--6000x4000.jpeg",
    },
    {
      name: "日産 スカイライン R34",
      price: "4,200,000",
      year: "1999年",
      distance: "145,000km",
      img: "/img/photos/automotive--hero--product-car-headlight--stationary--outdoor-road--close-up-partial-view--sleek-modern-luxurious--right-aligned--text-left-safe--6576x4384.jpeg",
    },
    {
      name: "VW ゴルフ TSI",
      price: "380,000",
      year: "2013年",
      distance: "98,000km",
      img: "/img/photos/automotive--feature--car-compact-boxy-light-blue--parked-outdoors--roadside-daytime-blue-sky--side-profile-car-lower-frame-sky-dominant--bright-calm-open--car-lower-center-right--text-top-safe--5082x2859.jpeg",
    },
    {
      name: "トヨタ ランドクルーザー",
      price: "2,850,000",
      year: "2015年",
      distance: "180,000km",
      img: "/img/photos/travel-automotive--article--car-suv-roofbox-landscape-mountain-sunset--parked-car-sunset-glow--mountain-road-overlook--golden-hour-car-lower-center-right--adventurous-serene-travel--car-lower-center-right--text-top-left-safe--5000x3333.jpeg",
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <SectionHeading sub="CASE STUDY" title="納得の高価買取事例" align="center" />
            <p className="text-slate-600 max-w-2xl mx-auto">
              Shonan Tradingでは、独自の海外販路を活かし、他社では評価されにくい車両も高価買取しています。<br />
              その一部をご紹介します。
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caseStudies.map((item, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="group bg-white rounded-lg overflow-hidden border border-gray-100">
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline mb-3 text-red-600">
                    <span className="text-xs font-bold mr-1 bg-red-100 px-2 py-1 rounded">買取価格</span>
                    <span className="text-2xl font-bold tracking-tight">{item.price}</span>
                    <span className="text-sm font-bold ml-1">円</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-4 h-14 line-clamp-2">{item.name}</h4>

                  <div className="flex gap-2 text-xs font-medium">
                    <span className="bg-slate-900 text-white px-3 py-1 rounded-sm">年式 {item.year}</span>
                    <span className="bg-slate-900 text-white px-3 py-1 rounded-sm">走行 {item.distance}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/buying">
            <Button variant="outline">
              もっと事例を見る
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

