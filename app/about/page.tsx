import React from 'react';
import { AboutHero } from '../components/about/AboutHero';
import { AboutMessage } from '../components/about/AboutMessage';
import { AboutCompany } from '../components/about/AboutCompany';

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      <AboutHero />
      <AboutMessage />
      <AboutCompany />
    </div>
  );
}

