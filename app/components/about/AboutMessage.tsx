import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';

export const AboutMessage: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-start gap-16">
        <div className="md:w-1/3">
          {/* Placeholder for CEO Image */}
          <div className="aspect-[3/4] bg-gray-200 relative overflow-hidden">
            <img src="/img/photos/corporate-business--article-feature--one-man-suit--standing-smiling-arms-crossed--studio-white-background--medium-shot-right-aligned--confident-professional-friendly--right--text-left-safe--6000x4000.jpeg" alt="代表 パトリック・ホーラン" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            <div className="absolute bottom-6 left-6 text-white z-10">
              <p className="text-sm font-bold opacity-80">代表</p>
              <p className="text-2xl font-serif">パトリック・ホーラン</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        </div>
        <div className="md:w-2/3">
          <SectionHeading sub="代表メッセージ" title="国境を超えて、価値をつなぐ。" />
          <div className="prose prose-lg text-slate-600">
            <p>
              こんにちは。Shonan Tradingのホーランです。<br />
              アイルランド出身の私は、日本車の品質の高さ、そして日本人が物を大切にする心に深く感銘を受けてきました。
            </p>
            <p>
              しかし同時に、日本では「価値がない」と見なされ、廃棄されてしまう車が多いことにも心を痛めていました。<br />
              世界には、その車を必要としている人が必ずいます。
            </p>
            <p>
              私たちは、日本とアイルランド・英国を繋ぐ架け橋となり、お客様の大切な一台を次のオーナーへと引き継ぎます。<br />
              どんなに古い車でも、まずは一度ご相談ください。その物語を、私たちが世界へ紡ぎます。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

