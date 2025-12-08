import React from 'react';
import { Reveal } from '../shared/Reveal';
import { SectionHeading } from '../shared/SectionHeading';

export const HomePhilosophy: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 z-10">
            <Reveal>
              <SectionHeading
                sub="私たちの理念"
                title={`日本の査定額に、\n諦めていませんか？`}
              />
              <div className="space-y-6 text-slate-600 text-lg leading-8">
                <p>
                  <span className="font-bold text-slate-900 bg-red-50 px-2">「10万キロ超えだから0円です」</span><br />
                  そんな言葉に、がっかりした経験はありませんか？
                </p>
                <p>
                  日本国内では「寿命」とされる車でも、海外では「まだまだ走れる高品質車」として熱烈に求められています。
                  特に、アイルランドやイギリスでは、日本の丁寧なメンテナンスを受けた欧州車や旧車が宝物のように扱われます。
                </p>
                <p>
                  私たちは、あなたの大切な一台を、その価値を真に理解してくれる世界のオーナーへ直接繋ぎます。
                  それが、Shonan Tradingの使命です。
                </p>
              </div>
              <div className="mt-8">
                <p className="text-lg font-serif italic text-slate-700">Patrick Horan</p>
                <p className="text-xs text-gray-400 mt-2">代表 パトリック・ホーラン</p>
              </div>
            </Reveal>
          </div>
          <div className="lg:w-1/2 relative">
            <Reveal delay={200}>
              <div className="relative">
                <div className="absolute -top-10 -right-10 w-3/4 h-3/4 bg-slate-100 z-0"></div>
                <img
                  src="/img/photos/corporate-business--article--two-men-handshake--shaking-hands--outdoor-business-site--close-up-centered--professional-agreement--center--text-center-safe--6113x4075.jpeg"
                  alt="ビジネス握手"
                  className="w-full h-auto relative z-10 aspect-[4/3] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-red-600 text-white p-6 z-20 hidden md:block">
                  <p className="text-2xl font-bold font-serif">Global<br />Connection</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

