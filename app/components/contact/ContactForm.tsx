'use client';

import React from 'react';
import { Phone, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';
import { Button } from '../shared/Button';
import { LineIcon } from '../shared/LineIcon';

export const ContactForm: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6 max-w-4xl">
      <div className="bg-red-50 p-6 mb-12 border-l-4 border-red-600 flex items-start">
        <CheckCircle className="w-6 h-6 mr-3 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h5 className="text-red-800 font-bold mb-1">返信目安：通常2営業日以内</h5>
          <p className="text-red-700/80 text-sm">お問い合わせが混み合っている場合、回答にお時間をいただくことがございます。</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Phone Card */}
        <div className="bg-white p-10 rounded-xl border border-gray-100 hover:border-red-600 transition-all duration-300 group flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
            <Phone className="w-8 h-8 text-red-600 group-hover:text-white transition-colors" />
          </div>
          <h3 className="font-bold text-xl text-slate-800 mb-2">お電話でのお問い合わせ</h3>
          <p className="text-slate-500 text-sm mb-6">お急ぎの方はこちらから</p>
          <a href="tel:0471102799" className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight hover:text-red-600 transition-colors block mb-2">
            04-7110-2799
          </a>
          <p className="text-sm font-bold text-slate-500 bg-gray-100 px-4 py-1 rounded-full">
            受付 10:00-17:00 (水・日定休)
          </p>
        </div>

        {/* LINE Card */}
        <div className="bg-white p-10 rounded-xl border border-gray-100 hover:border-[#06C755] transition-all duration-300 group flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-[#06C755]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#06C755] transition-colors">
            <LineIcon className="w-8 h-8 group-hover:[&>path]:fill-white transition-all" />
          </div>
          <h3 className="font-bold text-xl text-slate-800 mb-2">LINEでかんたん査定</h3>
          <p className="text-slate-500 text-sm mb-8">写真を送るだけで概算査定が可能です</p>

          <Button variant="line" onClick={() => window.alert('LINEアプリを開きます')} icon={LineIcon} className="w-full justify-center">
            友達追加する
          </Button>
        </div>
      </div>

      <SectionHeading sub="入力フォーム" title="お問い合わせフォーム" />

      <form className="space-y-8 mt-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center">お名前 <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
            <input type="text" className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" placeholder="例：山田 太郎" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center">フリガナ <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
            <input type="text" className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" placeholder="例：ヤマダ タロウ" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center">電話番号 <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
            <input type="tel" className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" placeholder="例：090-1234-5678" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center">メールアドレス <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
            <input type="email" className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" placeholder="例：example@shonantrading.co.jp" required />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-800 flex items-center">ご用件 <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
          <select className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" required>
            <option value="">選択してください</option>
            <option>自動車買取の査定依頼</option>
            <option>輸出・引越しのご相談</option>
            <option>その他お問い合わせ</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-800 flex items-center">お問い合わせ内容 <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-2">必須</span></label>
          <textarea rows={6} className="w-full border border-gray-300 p-4 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50" placeholder="車種、年式、走行距離、または輸出したいお荷物の詳細などをご記入ください。" required></textarea>
        </div>

        <div className="text-center pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-6">
            <a href="#" className="underline hover:text-red-600">プライバシーポリシー</a>に同意の上、送信してください。
          </p>
          <Button variant="primary" className="w-full md:w-auto min-w-[300px]">
            上記の内容で送信する
          </Button>
        </div>
      </form>
    </section>
  );
};

