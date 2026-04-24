import React, { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import image from '../assets/Frame 694.png';

const PromoBanner = () => {
  const { t } = useTranslation();
  const [seconds, setSeconds] = useState(694000);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const d = Math.floor(seconds / (24 * 3600));
  const h = Math.floor((seconds % (24 * 3600)) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <section className="bg-black text-white p-10 flex flex-col md:flex-row items-center justify-between rounded-lg">
      <div className="space-y-6">
        <p className="text-green-500 font-bold">{t('promo.categories')}</p>
        <h2 className="text-4xl font-bold leading-tight">
          {t('promo.title').split(' ').slice(0, 3).join(' ')} <br /> 
          {t('promo.title').split(' ').slice(3).join(' ')}
        </h2>

        <div className="flex gap-4">
          <div className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
            <span className="font-bold leading-none">{d}</span>
            <span className="text-[10px]">{t('promo.days')}</span>
          </div>
          <div className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
            <span className="font-bold leading-none">{h}</span>
            <span className="text-[10px]">{t('promo.hours')}</span>
          </div>
          <div className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
            <span className="font-bold leading-none">{m}</span>
            <span className="text-[10px]">{t('promo.minutes')}</span>
          </div>
          <div className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
            <span className="font-bold leading-none">{s}</span>
            <span className="text-[10px]">{t('promo.seconds')}</span>
          </div>
        </div>

        <button className="bg-green-500 text-black px-10 py-3 rounded font-bold hover:bg-green-400 transition-colors">
          {t('promo.buyNow')}
        </button>
      </div>

      <div className="w-full md:w-1/2 mt-10 md:mt-0">
        <img src={image} alt="Speaker" className="w-full h-auto object-contain" />
      </div>
    </section>
  );
};

export default PromoBanner;