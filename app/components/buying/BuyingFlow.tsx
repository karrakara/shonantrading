import React from 'react';
import { Mail, Car, FileText, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';
import { StepCard } from '../shared/StepCard';

export const BuyingFlow: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading sub="ご利用の流れ" title="カンタン4ステップで買取完了" align="center" />
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <StepCard
            number="1"
            title="お問い合わせ"
            text="フォーム、LINE、お電話にてご連絡ください。車種・年式・走行距離をお伝えいただければ概算査定も可能です。"
            icon={Mail}
          />
          <StepCard
            number="2"
            title="無料出張査定"
            text="柏市を中心に、専門スタッフがお車を拝見しに伺います。もちろん査定料や出張費は無料です。"
            icon={Car}
          />
          <StepCard
            number="3"
            title="金額提示・ご成約"
            text="直輸出価格に基づいた査定額をご提示します。金額にご納得いただければ、ご契約手続きに進みます。"
            icon={FileText}
          />
          <StepCard
            number="4"
            title="お支払い・引取"
            text="必要書類が揃い次第、ご指定の口座へお振込み。車両のお引き取り日程も柔軟に対応します。"
            icon={CheckCircle}
          />
        </div>
        <div className="mt-12 bg-gray-50 p-6 rounded border border-gray-200 text-sm text-slate-600 max-w-3xl mx-auto">
          <h5 className="font-bold mb-2">ご用意いただくもの</h5>
          <ul className="list-disc list-inside grid md:grid-cols-2 gap-2">
            <li>自動車検査証（車検証）</li>
            <li>自賠責保険証明書</li>
            <li>自動車納税証明書</li>
            <li>印鑑登録証明書（軽自動車は不要）</li>
            <li>実印</li>
            <li>振込口座情報</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

