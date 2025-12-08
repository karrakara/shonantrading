import React from 'react';
import { Reveal } from '../shared/Reveal';
import { SectionHeading } from '../shared/SectionHeading';

export const HomeVoice: React.FC = () => {
  const voices = [
    {
      user: "柏市在住 40代男性",
      car: "BMW 3シリーズ (2012年式 / 13万km)",
      title: "「廃車にするしかない」と言われた車が...",
      text: "大手チェーン店では「値段がつかない」と言われ廃車費用を請求されそうになりましたが、Shonan Tradingさんは「エンジンの調子が良い」と評価してくれ、15万円で買い取ってくれました。感動です。",
      tag: "買取実績"
    },
    {
      user: "イギリス赴任 30代女性",
      car: "家具・日用品 + 軽自動車",
      title: "個人の引越し荷物も柔軟に対応してくれた",
      text: "愛車の軽自動車と、現地の家で使う家具を一緒に送りたくて相談しました。他の業者には断られましたが、こちらはコンテナ混載で安く、安全に運んでくれました。",
      tag: "輸出代行"
    },
    {
      user: "松戸市在住 50代男性",
      car: "日産 スカイライン (R32)",
      title: "価値のわかる人に譲りたかった",
      text: "長年連れ添ったスカイライン。国内で改造車扱いされるのが嫌で相談しました。アイルランドの熱心なファンの元へ渡ると聞き、安心して手放せました。",
      tag: "買取実績"
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading sub="実績・お客様の声" title="確かな実績と、喜びの声" />

        <div className="grid md:grid-cols-3 gap-8">
          {voices.map((item, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-slate-50 p-8 border border-gray-100 hover:border-red-600 transition-colors h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold bg-slate-200 text-slate-700 px-2 py-1 rounded">{item.tag}</span>
                  <div className="flex text-yellow-400 text-xs">★★★★★</div>
                </div>
                <h4 className="font-bold text-lg mb-3 leading-snug">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-6 mb-6 flex-grow">{item.text}</p>
                <div className="border-t border-gray-200 pt-4 mt-auto">
                  <p className="text-xs font-bold text-slate-900">{item.user}</p>
                  <p className="text-xs text-slate-500">{item.car}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

