import React from 'react';
import { Users, Anchor, Globe, Car, Ship, TrendingUp, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';
import { Button } from '../shared/Button';
import Link from 'next/link';

export const ServiceConcept: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <SectionHeading sub="ビジネスモデル" title="Shonan Tradingの役割" align="center" />
        <p className="text-slate-600 leading-8 text-lg">
          私たちは「中古車買取」と「輸出物流」という2つの事業を軸に、<br className="hidden md:inline" />
          日本国内の資産（車・製品）を、それを必要とする世界の市場へ最適配分するハブとしての役割を担っています。<br />
          中間業者を介さないダイレクトな取引により、お客様への高価還元と、海外バイヤーへの適正価格での提供を両立しています。
        </p>
      </div>

      {/* Diagram-like Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-24">
        <div className="bg-slate-50 p-8 text-center border-t-4 border-slate-300">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-8 h-8 text-slate-700" />
          </div>
          <h3 className="font-bold text-xl mb-4">日本のオーナー様</h3>
          <p className="text-sm text-slate-600 leading-6">
            愛着のある車や、処分に困っている荷物。<br />
            「高く売りたい」「安く送りたい」
          </p>
        </div>

        <div className="bg-white p-8 text-center border border-red-100 relative z-10 transform md:-translate-y-4">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            Our Mission
          </div>
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Anchor className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="font-bold text-2xl mb-2 font-serif">Shonan Trading</h3>
          <p className="text-red-600 font-bold text-xs tracking-widest uppercase mb-4">Direct Connect</p>
          <p className="text-sm text-slate-600 leading-6 border-t border-gray-100 pt-4">
            中間マージンを排除し、<br />
            ダイレクトにマッチング。<br />
            通関・船積み・検査を一貫対応。
          </p>
        </div>

        <div className="bg-slate-50 p-8 text-center border-t-4 border-slate-300">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <Globe className="w-8 h-8 text-slate-700" />
          </div>
          <h3 className="font-bold text-xl mb-4">世界のユーザー様</h3>
          <p className="text-sm text-slate-600 leading-6">
            アイルランド、イギリス、アメリカ等。<br />
            「品質の良い日本車が欲しい」
          </p>
        </div>
      </div>

      {/* Service 1 */}
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-24 border-b border-gray-100 pb-24">
        <div className="lg:w-1/2">
          <div className="aspect-[16/9] overflow-hidden rounded">
            <img src="/img/photos/automotive-dealership--feature--two-men-exchanging-car-key--exchanging-car-key--car-dealership-counter--close-up-hands-key--professional-transactional--center--text-top-safe--7360x4912.jpeg" alt="車の買取取引" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
        <div className="lg:w-1/2">
          <span className="text-red-600 font-bold tracking-widest text-xs uppercase mb-2 block">Service 01</span>
          <h3 className="text-3xl font-serif font-bold mb-6">中古車買取・販売事業</h3>
          <p className="text-slate-600 leading-8 mb-6">
            千葉県柏市を拠点に、欧州車（VW, Audi, BMW）や日本の旧車（スカイライン, ランクル等）に特化した買取を行っています。<br />
            一般的な国内相場ではなく、海外での需要に基づいた査定基準を持つことで、他社では値段がつかないような過走行車や低年式車でも高価買取を実現しています。
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-gray-100 px-4 py-2 text-sm text-slate-700 rounded-full flex items-center"><Car className="w-4 h-4 mr-2" /> 輸入車・旧車特化</div>
            <div className="bg-gray-100 px-4 py-2 text-sm text-slate-700 rounded-full flex items-center"><TrendingUp className="w-4 h-4 mr-2" /> 海外相場査定</div>
          </div>
          <Link href="/buying">
            <Button variant="outline">
              買取サービスの詳細
            </Button>
          </Link>
        </div>
      </div>

      {/* Service 2 */}
      <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
        <div className="lg:w-1/2">
          <div className="aspect-[16/9] overflow-hidden rounded">
            <img src="/img/photos/logistics-shipping--article--two-people-safety-gear--woman-pointing-man-observing--shipping-container-yard--backs-to-camera-looking-into-scene--professional-industrial-focused--text-left-safe--text-left-safe--7512x5011.jpeg" alt="コンテナ物流" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
        <div className="lg:w-1/2">
          <span className="text-red-600 font-bold tracking-widest text-xs uppercase mb-2 block">Service 02</span>
          <h3 className="text-3xl font-serif font-bold mb-6">輸出・物流コーディネート事業</h3>
          <p className="text-slate-600 leading-8 mb-6">
            自動車、バイク、自動車部品、そして家具などの引越し荷物。<br />
            FCL（Full Container Load）コンテナを利用し、形状の異なる様々な貨物を安全かつ効率的に混載して輸出するロジスティクスサービスです。<br />
            個人の海外引越しから、海外バイヤーの仕入れサポートまで幅広く対応します。
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-gray-100 px-4 py-2 text-sm text-slate-700 rounded-full flex items-center"><Ship className="w-4 h-4 mr-2" /> コンテナ混載技術</div>
            <div className="bg-gray-100 px-4 py-2 text-sm text-slate-700 rounded-full flex items-center"><ShieldCheck className="w-4 h-4 mr-2" /> 通関・検査代行</div>
          </div>
          <Link href="/export">
            <Button variant="outline">
              輸出・引越しの詳細
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

