import React from 'react';
import { ExportHero } from '../components/export/ExportHero';
import { ExportContent } from '../components/export/ExportContent';
import { ExportGallery } from '../components/export/ExportGallery';

export default function ExportPage() {
  return (
    <div className="w-full bg-white">
      <ExportHero />
      <ExportContent />
      <ExportGallery />
    </div>
  );
}

