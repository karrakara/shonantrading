import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';

export const BuyingTarget: React.FC = () => {
  const targetCars = [
    { title: "欧州車全般", desc: "VW, Audi, BMWなど。10万km超えも大歓迎。", img: "/img/photos/automotive-luxury-performance--article--sports-car-rear-quarter-panel--static-display--indoor-car-show--close-up-shallow-depth-of-field--sleek-sophisticated--left-center--text-right-safe--6000x4000.jpeg" },
    { title: "旧車・名車", desc: "スカイライン(GT-R, ハコスカ), シルビア等", img: "/img/photos/automotive--hero--product-car-headlight--stationary--outdoor-road--close-up-partial-view--sleek-modern-luxurious--right-aligned--text-left-safe--6576x4384.jpeg" },
    { title: "4WD・SUV", desc: "ランドクルーザー, ジムニーなど", img: "/img/photos/travel-automotive--article--car-suv-roofbox-landscape-mountain-sunset--parked-car-sunset-glow--mountain-road-overlook--golden-hour-car-lower-center-right--adventurous-serene-travel--car-lower-center-right--text-top-left-safe--5000x3333.jpeg" },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionHeading sub="買取対象車種" title="こんなお車、特に高く買います" />
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {targetCars.map((car, i) => (
            <div key={i} className="group relative overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={car.img} alt={car.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="bg-white p-6 border-b-4 border-red-600">
                <h4 className="text-xl font-bold font-serif mb-2">{car.title}</h4>
                <p className="text-slate-600 text-sm">{car.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

