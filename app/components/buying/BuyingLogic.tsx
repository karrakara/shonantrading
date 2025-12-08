import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';

export const BuyingLogic: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading sub="選ばれる理由" title="なぜ、他社より高く買い取れるのか？" align="center" />

        <div className="mt-20 flex flex-col lg:flex-row items-center gap-12 relative">
          <div className="lg:w-1/2 bg-white p-10 md:p-16 relative z-10 lg:-mr-20 lg:translate-x-10 border-t-4 border-red-600">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="text-red-600 text-5xl font-serif mr-4 opacity-20">01</span>
              <span>中間マージンをカットする<br />「直輸出」モデル</span>
            </h3>
            <p className="text-slate-600 leading-7">
              一般的な買取店は、買い取った車を日本のオートオークションに出品するため、出品料や手数料、中間業者の利益が発生します。その分、お客様への買取額は減ってしまいます。<br /><br />
              Shonan Tradingは、<strong>アイルランド・英国の提携ディーラーへ直接輸出</strong>します。中間業者を一切挟まないため、そのマージン分を買取価格に上乗せして還元できるのです。
            </p>
          </div>
          <div className="lg:w-2/3 h-[400px] lg:h-[500px]">
            <img src="/img/photos/logistics-shipping--article--two-people-safety-gear--woman-pointing-man-observing--shipping-container-yard--backs-to-camera-looking-into-scene--professional-industrial-focused--text-left-safe--text-left-safe--7512x5011.jpeg" alt="コンテナヤード" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="mt-24 flex flex-col lg:flex-row-reverse items-center gap-12 relative">
          <div className="lg:w-1/2 bg-slate-900 text-white p-10 md:p-16 relative z-10 lg:-ml-20 lg:-translate-x-10 border-t-4 border-red-600">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="text-white text-5xl font-serif mr-4 opacity-20">02</span>
              <span>「海外で人気」な<br />ニッチ車種に特化</span>
            </h3>
            <p className="text-gray-300 leading-7">
              日本では「10万キロ＝廃車」というイメージがありますが、海外では「メンテナンスさえしていれば20万キロでも現役」です。<br /><br />
              大手買取店が敬遠する「多走行の欧州車（Audi, BMW, VW）」や「日本の旧車（スカイライン, ランクル）」の本当の価値を、私たちは知っています。だからこそ、強気の価格提示が可能なのです。
            </p>
          </div>
          <div className="lg:w-2/3 h-[400px] lg:h-[500px]">
            <img src="/img/photos/automotive-luxury-performance--article--sports-car-rear-quarter-panel--static-display--indoor-car-show--close-up-shallow-depth-of-field--sleek-sophisticated--left-center--text-right-safe--6000x4000.jpeg" alt="スポーツカー" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

