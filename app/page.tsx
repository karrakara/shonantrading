import React from 'react';
import { HomeHero } from './components/home/HomeHero';
import { HomePhilosophy } from './components/home/HomePhilosophy';
import { HomeCaseStudies } from './components/home/HomeCaseStudies';
import { HomeServices } from './components/home/HomeServices';
import { HomeVoice } from './components/home/HomeVoice';
import { CTA } from './components/shared/CTA';

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <HomeHero />
      <HomePhilosophy />
      <HomeCaseStudies />
      <HomeServices />
      <HomeVoice />
      <CTA />
    </div>
  );
}
