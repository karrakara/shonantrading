import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StepCardProps {
  number: string;
  title: string;
  text: string;
  icon: LucideIcon;
}

export const StepCard: React.FC<StepCardProps> = ({ number, title, text, icon: Icon }) => (
  <div className="relative p-8 bg-white border border-gray-100 group">
    <div className="absolute -top-6 left-6 w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-serif font-bold text-xl rounded-sm group-hover:bg-red-600 transition-colors">
      {number}
    </div>
    <div className="mt-4">
      <div className="flex items-center mb-4 text-slate-800">
        <Icon className="w-6 h-6 mr-3 text-red-600" />
        <h4 className="font-bold text-lg">{title}</h4>
      </div>
      <p className="text-slate-600 text-sm leading-6">{text}</p>
    </div>
  </div>
);

