import React from 'react';
import Link from 'next/link';
import { CheckCircle, Ship } from 'lucide-react';
import { Reveal } from '../shared/Reveal';
import { SectionHeading } from '../shared/SectionHeading';
import { Button } from '../shared/Button';

export const HomeServices: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <SectionHeading sub="事業内容" title="選ばれる2つの事業" align="center" />
          <p className="text-center text-slate-600 max-w-2xl mx-auto mb-16">
            お客様のニーズに合わせて、「国内での買取」と「海外への輸出代行」の2つのサービスをご提供しています。
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Service 1 */}
          <Reveal delay={100}>
            <div className="bg-white overflow-hidden flex flex-col h-full group">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="/img/photos/automotive-dealership--feature--two-men-exchanging-car-key--exchanging-car-key--car-dealership-counter--close-up-hands-key--professional-transactional--center--text-top-safe--7360x4912.jpeg"
                  alt="車の鍵を交換する様子"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-serif font-bold text-white">自動車買取サービス</h3>
                </div>
              </div>
              <div className="p-8 flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-red-100 text-red-700 px-3 py-1 text-xs font-bold rounded-full">国内・法人/個人</span>
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 text-xs font-bold rounded-full">千葉県・柏中心</span>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  <strong className="block text-slate-900 mb-2">欧州車・旧車を売りたい方へ。</strong>
                  アイルランド・英国への直結ルートを持つ私たちだからこそ提示できる「高価買取」があります。他社査定額に満足できなかった方、ぜひご相談ください。
                </p>
                <ul className="mb-8 space-y-2 text-sm text-slate-500">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-red-500 mr-2" /> 10万km超え・過走行車歓迎</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-red-500 mr-2" /> 無料出張査定（千葉県内）</li>
                </ul>
                <Link href="/buying">
                  <Button variant="outline" className="w-full">
                    詳細・査定の流れを見る
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Service 2 */}
          <Reveal delay={300}>
            <div className="bg-white overflow-hidden flex flex-col h-full group">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="/img/photos/logistics-shipping--article--two-people-safety-gear--woman-pointing-man-observing--shipping-container-yard--backs-to-camera-looking-into-scene--professional-industrial-focused--text-left-safe--text-left-safe--7512x5011.jpeg"
                  alt="コンテナヤードでの作業風景"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-serif font-bold text-white">輸出・引越し代行</h3>
                </div>
              </div>
              <div className="p-8 flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 text-xs font-bold rounded-full">海外向け</span>
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 text-xs font-bold rounded-full">全国対応</span>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  <strong className="block text-slate-900 mb-2">車・バイク・家具を送りたい方へ。</strong>
                  海外引越しや個人輸出を、FCLコンテナ混載技術でフルサポート。大手物流会社では断られるような「部品と車両の混載」なども柔軟に対応します。
                </p>
                <ul className="mb-8 space-y-2 text-sm text-slate-500">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-red-500 mr-2" /> 自動車・バイク・家具の混載</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-red-500 mr-2" /> 輸出前検査・写真撮影代行</li>
                </ul>
                <Link href="/export">
                  <Button variant="outline" className="w-full">
                    詳細・輸出品目を見る
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

