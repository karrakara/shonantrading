import React from 'react';
import Link from 'next/link';
import { Button } from './Button';
import { LineIcon } from './LineIcon';

interface CTAProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  variant?: 'red' | 'dark';
}

export const CTA: React.FC<CTAProps> = ({
  title = "輸出・引越しのお見積もりは\n無料です。",
  description = "「これ送れるかな？」という疑問も、まずはお気軽にご相談ください。",
  primaryButtonText = "お問い合わせフォーム",
  primaryButtonLink = "/contact",
  secondaryButtonText = "LINEで相談する",
  secondaryButtonLink = "#",
  variant = 'red',
}) => {
  const bgColor = variant === 'red' ? 'bg-red-600' : 'bg-slate-900';

  return (
    <section className={`py-24 ${bgColor} text-white text-center`}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif mb-6">
          {title.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i < title.split('\n').length - 1 && <br />}
            </span>
          ))}
        </h2>
        <p className="mb-10 text-white/90">{description}</p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <Link href={primaryButtonLink}>
            <Button variant="white">
              {primaryButtonText}
            </Button>
          </Link>
          <Link href={secondaryButtonLink}>
            <Button variant="line" icon={LineIcon}>
              {secondaryButtonText}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

