import React from 'react';
import { Car, Ship, FileText } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';

export const ExportContent: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/2">
          <SectionHeading sub="サービス詳細" title={`自動車・バイク・家具。\nなんでも送れます。`} />
          <p className="text-slate-600 text-lg leading-8 mb-8">
            Shonan Tradingは、FCL（コンテナ単位）での混載技術に長けています。<br />
            一般的な物流会社では「車は車だけ」「家財は家財だけ」と分けられがちですが、私たちはコンテナ内の空間を最大限活用し、お客様の多様な荷物を一度に送るプランニングを得意としています。
          </p>
          <p className="text-slate-600 leading-7">
            個人の方の海外引越しや、小規模なビジネス輸出など、大手では断られるような案件もぜひご相談ください。
          </p>
        </div>
        <div className="lg:w-1/2 grid gap-6">
          <div className="bg-slate-50 p-6 border-l-4 border-red-600">
            <h4 className="font-bold text-lg mb-2 flex items-center"><Car className="w-5 h-5 mr-2 text-red-600" /> 自動車・バイク輸出</h4>
            <p className="text-sm text-slate-600">車両の固定（ラッシング）技術に自信あり。部品との混載も可能です。</p>
          </div>
          <div className="bg-slate-50 p-6 border-l-4 border-black">
            <h4 className="font-bold text-lg mb-2 flex items-center"><Ship className="w-5 h-5 mr-2 text-black" /> 海外引越し・家具</h4>
            <p className="text-sm text-slate-600">ビンテージ家具や家財道具。梱包から通関手続きまでサポートします。</p>
          </div>
          <div className="bg-slate-50 p-6 border-l-4 border-gray-400">
            <h4 className="font-bold text-lg mb-2 flex items-center"><FileText className="w-5 h-5 mr-2 text-gray-400" /> 輸出前検査・撮影</h4>
            <p className="text-sm text-slate-600">海外バイヤー向けのコンディションチェック、高品質な写真撮影代行。</p>
          </div>
        </div>
      </div>
    </section>
  );
};

