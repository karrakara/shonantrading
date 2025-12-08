import React from 'react';
import { ServiceHero } from '../components/service/ServiceHero';
import { ServiceConcept } from '../components/service/ServiceConcept';
import { CTA } from '../components/shared/CTA';
import { Button } from '../components/shared/Button';
import Link from 'next/link';

export default function ServicePage() {
  return (
    <div className="w-full bg-white">
      <ServiceHero />
      <ServiceConcept />
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif mb-6">ビジネスパートナーをお探しの方へ</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            海外への輸出をお考えの業者様、または特定の車種をお探しの海外バイヤー様。<br />
            Shonan Tradingは、柔軟な対応力で御社のビジネスをサポートします。
          </p>
          <Link href="/contact">
            <Button variant="primary">
              お問い合わせ
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

