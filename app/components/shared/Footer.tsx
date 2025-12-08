import React from 'react';
import Link from 'next/link';
import { ChevronRight, Phone } from 'lucide-react';
import { LineIcon } from './LineIcon';
import { InstagramIcon } from './InstagramIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold font-serif mb-4 tracking-wider">SHONAN TRADING</h2>
            <p className="text-xs text-gray-400 mb-6">千葉県公安委員会許可 第000000000000号</p>
            <p className="text-gray-500 text-sm leading-6">
              Shonan Auto Export<br />
              〒277-0923<br />千葉県柏市塚崎1444-3
            </p>
          </div>
          <div>
            <h3 className="text-red-600 font-bold text-sm tracking-widest mb-6">サービス</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/service">事業内容</Link>
              </li>
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/buying">自動車買取サービス</Link>
              </li>
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/export">自動車輸出・引越し</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-600 font-bold text-sm tracking-widest mb-6">企業情報</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/about">会社概要</Link>
              </li>
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/about">代表挨拶</Link>
              </li>
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/contact">採用情報</Link>
              </li>
              <li className="hover:text-white transition-colors flex items-center">
                <ChevronRight className="w-3 h-3 mr-2" />
                <Link href="/contact">お問い合わせ</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-600 font-bold text-sm tracking-widest mb-6">お問い合わせ</h3>
            <div className="text-gray-400 text-sm mb-4">
              <p className="mb-1 flex items-center">
                <Phone className="w-4 h-4 mr-2" /> 04-7110-2799
              </p>
              <p className="pl-6 text-xs text-gray-500">10:00-17:00 (水・日定休)</p>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="group w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 transition-all cursor-pointer">
                <InstagramIcon className="w-5 h-5 group-hover:[&>path]:fill-white transition-all" />
              </a>
              <a href="#" className="group w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#06C755] transition-colors cursor-pointer">
                <LineIcon className="w-5 h-5 group-hover:[&>path]:fill-white transition-all" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-900 pt-8 text-center text-gray-600 text-xs tracking-widest flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Shonan Trading LLC. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">プライバシーポリシー</Link>
            <Link href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

