import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';

export const BuyingExamples: React.FC = () => {
  const examples = [
    {
      name: "BMW 3シリーズ ツーリング",
      price: "450,000",
      year: "2012年",
      distance: "112,000km",
      img: "/img/photos/automotive-luxury-performance--article--sports-car-rear-quarter-panel--static-display--indoor-car-show--close-up-shallow-depth-of-field--sleek-sophisticated--left-center--text-right-safe--6000x4000.jpeg",
      note: "過走行・車検切れ"
    },
    {
      name: "日産 スカイライン (R34)",
      price: "4,200,000",
      year: "1999年",
      distance: "145,000km",
      img: "/img/photos/automotive--hero--product-car-headlight--stationary--outdoor-road--close-up-partial-view--sleek-modern-luxurious--right-aligned--text-left-safe--6576x4384.jpeg",
      note: "海外人気車種"
    },
    {
      name: "VW ゴルフ TSI",
      price: "380,000",
      year: "2013年",
      distance: "98,000km",
      img: "/img/photos/automotive--feature--car-compact-boxy-light-blue--parked-outdoors--roadside-daytime-blue-sky--side-profile-car-lower-frame-sky-dominant--bright-calm-open--car-lower-center-right--text-top-safe--5082x2859.jpeg",
      note: "高年式・多走行"
    },
    {
      name: "トヨタ ランドクルーザー プラド",
      price: "2,850,000",
      year: "2015年",
      distance: "180,000km",
      img: "/img/photos/travel-automotive--article--car-suv-roofbox-landscape-mountain-sunset--parked-car-sunset-glow--mountain-road-overlook--golden-hour-car-lower-center-right--adventurous-serene-travel--car-lower-center-right--text-top-left-safe--5000x3333.jpeg",
      note: "輸出向け高需要"
    },
    {
      name: "Audi A4 アバント",
      price: "520,000",
      year: "2014年",
      distance: "125,000km",
      img: "/img/photos/automotive-rental--article--car-red-compact--car-parked-by-water--city-port-coastal--eye-level-medium-shot--urban-modern-travel--car-front-right--text-left-safe--6048x4024.jpeg",
      note: "欧州ワゴン"
    },
    {
      name: "ホンダ オデッセイ",
      price: "280,000",
      year: "2011年",
      distance: "135,000km",
      img: "/img/photos/automotive-family-vehicles--feature--family-four-people-minivan--family-interacting-near-minivan--outdoor-parking-lot-park--medium-shot-family-left-minivan-right--happy-warm-family-oriented--family-left-car-right--text-right-safe--6000x4000.jpeg",
      note: "ファミリーカー"
    },
    {
      name: "メルセデス・ベンツ Cクラス",
      price: "680,000",
      year: "2013年",
      distance: "108,000km",
      img: "/img/photos/automotive-service--hero--car-detailing--polishing-car-hood--indoor-detailing-shop--close-up-angled--professional-clean-vibrant--car-front-and-hood--text-right-safe--5472x3648.jpeg",
      note: "高級セダン"
    },
    {
      name: "スバル レガシィ ツーリングワゴン",
      price: "320,000",
      year: "2010年",
      distance: "156,000km",
      img: "/img/photos/automotive--article--person-driving-car--operating-car-controls--car-interior--close-up-car-cockpit--functional--full-frame--text-right-safe--7360x4912.jpeg",
      note: "AWD・過走行"
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="container mx-auto px-6">
        <SectionHeading sub="CASE STUDY" title="納得の高価買取事例" align="center" />
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          他社では評価されにくかった車両も、独自の海外販路を持つShonan Tradingなら高額査定が可能です。
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {examples.map((item, i) => (
            <div key={i} className="bg-white border border-gray-200 group">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-0 left-0 bg-black/70 text-white text-xs px-3 py-1 font-bold">
                  {item.note}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-baseline mb-2">
                  <span className="text-xs text-red-600 font-bold mr-2">買取価格</span>
                  <span className="text-2xl font-bold text-red-600 tracking-tight">{item.price}</span>
                  <span className="text-sm text-red-600 font-bold ml-1">円</span>
                </div>
                <h4 className="font-bold text-slate-800 mb-4 h-12 leading-snug flex items-center">{item.name}</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 px-3 py-2 border border-slate-100 rounded">
                    <span className="block text-slate-400 mb-1">年式</span>
                    <span className="font-bold text-slate-700">{item.year}</span>
                  </div>
                  <div className="bg-slate-50 px-3 py-2 border border-slate-100 rounded">
                    <span className="block text-slate-400 mb-1">走行距離</span>
                    <span className="font-bold text-slate-700">{item.distance}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

