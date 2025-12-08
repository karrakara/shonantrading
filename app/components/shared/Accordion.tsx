'use client';

import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface AccordionProps {
  question: string;
  answer: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-bold text-slate-800 group-hover:text-red-600 transition-colors pr-8">
          <span className="text-red-600 mr-4">Q.</span>{question}
        </span>
        <ChevronRight className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
        <div className="text-slate-600 leading-7 pl-8 border-l-2 border-gray-100 ml-2">
          {answer}
        </div>
      </div>
    </div>
  );
};

