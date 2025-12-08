import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';

export const ExportGallery: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <SectionHeading sub="実績ギャラリー" title="輸出・販売事例" dark />

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Item 1 - Big */}
          <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-sm cursor-pointer">
            <img src="/img/photos/automotive-luxury-performance--article--sports-car-rear-quarter-panel--static-display--indoor-car-show--close-up-shallow-depth-of-field--sleek-sophisticated--left-center--text-right-safe--6000x4000.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" alt="BMW M3 イギリスへ輸出" />
            <div className="absolute bottom-0 left-0 bg-red-600 text-white p-4">
              <p className="font-bold">BMW M3 (イギリスへ輸出)</p>
              <p className="text-xs">車両・部品混載</p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-sm">
            <img src="/img/photos/automotive--feature--car-compact-boxy-light-blue--parked-outdoors--roadside-daytime-blue-sky--side-profile-car-lower-frame-sky-dominant--bright-calm-open--car-lower-center-right--text-top-safe--5082x2859.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="コンパクトカー輸出事例" />
          </div>
          {/* Item 3 */}
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-sm">
            <img src="/img/photos/travel-automotive--article--car-suv-roofbox-landscape-mountain-sunset--parked-car-sunset-glow--mountain-road-overlook--golden-hour-car-lower-center-right--adventurous-serene-travel--car-lower-center-right--text-top-left-safe--5000x3333.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="SUV輸出事例" />
          </div>
          {/* Item 4 */}
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-sm">
            <img src="/img/photos/automotive--hero--product-car-headlight--stationary--outdoor-road--close-up-partial-view--sleek-modern-luxurious--right-aligned--text-left-safe--6576x4384.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="高級車ヘッドライト" />
          </div>
          {/* Item 5 */}
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-sm">
            <img src="/img/photos/shipping-logistics--hero--shipping-port-container-terminal--port-operations-at-night--commercial-shipping-port--aerial-top-down-view--busy-industrial-global--left-half-dominant--text-right-safe--3992x2242.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="コンテナターミナル" />
          </div>
        </div>
      </div>
    </section>
  );
};

