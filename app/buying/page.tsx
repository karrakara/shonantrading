import React from 'react';
import { BuyingHero } from '../components/buying/BuyingHero';
import { BuyingLogic } from '../components/buying/BuyingLogic';
import { BuyingExamples } from '../components/buying/BuyingExamples';
import { BuyingFlow } from '../components/buying/BuyingFlow';
import { BuyingTarget } from '../components/buying/BuyingTarget';
import { CTA } from '../components/shared/CTA';

export default function BuyingPage() {
  return (
    <div className="w-full bg-white">
      <BuyingHero />
      <BuyingLogic />
      <BuyingExamples />
      <BuyingFlow />
      <BuyingTarget />
      <CTA
        title="LINEで写真を送るだけ。\n簡単概算査定。"
        description="千葉県柏市を中心に、無料出張査定も行っています。"
      />
    </div>
  );
}

