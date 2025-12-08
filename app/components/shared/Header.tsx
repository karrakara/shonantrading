'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { LineIcon } from './LineIcon';
import { InstagramIcon } from './InstagramIcon';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: '/', label: 'ホーム' },
    { id: '/service', label: '事業内容' },
    { id: '/buying', label: '買取サービス' },
    { id: '/export', label: '輸出・引越し' },
    { id: '/about', label: '会社概要' },
    { id: '/contact', label: 'お問い合わせ' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white py-3' : 'bg-transparent py-5 text-white'}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div>
              <div className={`font-serif font-bold text-2xl tracking-widest leading-none ${scrolled ? 'text-black' : 'text-white'}`}>
                SHONAN<span className="text-red-600">.</span>
              </div>
              <p className={`text-[10px] tracking-wider mt-1 ${scrolled ? 'text-gray-500' : 'text-gray-300'}`}>
                千葉県柏市の中古車輸出・買取
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center">
            <nav className="flex items-center space-x-8 mr-8">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.id}
                  className={`text-xs font-bold tracking-widest hover:text-red-600 transition-colors uppercase ${scrolled ? 'text-slate-800' : 'text-white'}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center space-x-4 border-l border-gray-200/20 pl-6">
              <a href="#" className={`hover:opacity-70 transition-opacity ${scrolled ? 'text-black' : 'text-white'}`}>
                <InstagramIcon className="w-5 h-5" />
              </a>
              <div className="text-right hidden xl:block">
                <p className={`text-[10px] ${scrolled ? 'text-gray-500' : 'text-gray-300'}`}>お電話でのお問い合わせ</p>
                <p className={`text-lg font-bold leading-none ${scrolled ? 'text-black' : 'text-white'}`}>04-7110-2799</p>
              </div>
              <Link href="/contact">
                <Button
                  variant="primary"
                  className="px-6 py-3 text-xs"
                >
                  無料査定依頼
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <Link href="/contact">
              <Button variant="primary" className="px-3 py-2 text-[10px]">
                査定依頼
              </Button>
            </Link>
            <button className="z-50 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="text-black w-6 h-6" /> : <Menu className={`${scrolled ? 'text-black' : 'text-white'} w-6 h-6`} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 overflow-y-auto">
          <div className="flex flex-col space-y-6 mb-12">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif font-bold text-slate-900 text-left border-b border-gray-100 pb-4"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-auto pb-12 space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-xs text-gray-500 mb-2">お電話でのお問い合わせ</p>
              <a href="tel:0471102799" className="text-2xl font-bold block mb-4">04-7110-2799</a>
              <p className="text-xs text-gray-400">10:00-17:00 (水・日定休)</p>
            </div>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full">
                お問い合わせ・査定依頼
              </Button>
            </Link>
            <div className="flex justify-center space-x-8 pt-4">
              <InstagramIcon className="w-8 h-8 text-slate-400" />
              <LineIcon className="w-8 h-8 text-slate-400" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

