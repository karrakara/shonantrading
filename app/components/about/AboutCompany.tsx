import React from 'react';
import { MapPin } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';

export const AboutCompany: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeading sub="会社概要" title="会社概要" />

        <div className="bg-white p-8 md:p-12 border border-gray-100">
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-y-8">
            <dt className="font-bold text-slate-900 border-l-4 border-red-600 pl-4">会社名</dt>
            <dd className="md:col-span-2 text-slate-600">Shonan Trading合同会社 / Shonan Auto Export</dd>

            <dt className="font-bold text-slate-900 border-l-4 border-red-600 pl-4">代表者</dt>
            <dd className="md:col-span-2 text-slate-600">ホーラン スティーブン パトリック</dd>

            <dt className="font-bold text-slate-900 border-l-4 border-red-600 pl-4">所在地</dt>
            <dd className="md:col-span-2 text-slate-600">
              〒277-0923 千葉県柏市塚崎1444-3<br />
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-red-600 text-sm hover:underline flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1" /> Google Mapで見る
              </a>
            </dd>

            <dt className="font-bold text-slate-900 border-l-4 border-red-600 pl-4">連絡先</dt>
            <dd className="md:col-span-2 text-slate-600">
              Tel: 04-7110-2799 (10:00-17:00 水・日定休)<br />
              Email: sales@shonantrading.co.jp
            </dd>

            <dt className="font-bold text-slate-900 border-l-4 border-red-600 pl-4">事業内容</dt>
            <dd className="md:col-span-2 text-slate-600">
              中古車輸出販売 / 中古車買取事業 / 輸出・引越し代行
            </dd>
          </dl>
        </div>

        {/* Map iframe placeholder */}
        <div className="mt-12 w-full h-[400px] bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-500">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.332306361732!2d139.9876543!3d35.840898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018831f28e23f99%3A0x0!2z5Y2D6JGJ55yM5p-P5biC5aGa5bSO77yR77yU77yU77yU4oiS77yT!5e0!3m2!1sja!2sjp!4v1620000000000!5m2!1sja!2sjp"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="Office Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

