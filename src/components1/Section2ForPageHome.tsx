import React from "react";
import { useTranslation } from "react-i18next";
import image from '../assets/ps5-slim-goedkope-playstation_large 1.svg';
import image1 from '../assets/attractive-woman-wearing-hat-posing-black-background 1.svg';
import image2 from '../assets/Frame 707.svg';
import image3 from '../assets/Frame 706.svg';

const Section2ForPageHome = () => {
  const { t } = useTranslation();

  return (
    <section className="max-w-[1350px] mx-auto mt-10 font-sans">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-[#DB4444] rounded"></div>
        <span className="text-[#DB4444] font-bold">{t('featured.subtitle')}</span>
      </div>
      
      <h2 className="text-4xl font-bold mb-10">{t('featured.title')}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
        
        <div className="relative bg-black rounded flex flex-col justify-end p-8 min-h-[600px] overflow-hidden">
          <img src={image} alt="PS5" className="absolute inset-0 m-auto object-contain" />
          <div className="relative z-10 space-y-3">
            <h3 className="text-2xl font-bold">{t('featured.ps5.title')}</h3>
            <p className="text-sm text-gray-300 max-w-[240px]">{t('featured.ps5.desc')}</p>
            <button className="border-b border-gray-500 pb-1 font-medium hover:text-gray-400 w-fit">
                {t('featured.shopNow')}
            </button>
          </div>
        </div>

        <div className="grid grid-rows-2 gap-8">
          
          <div className="relative bg-black rounded flex flex-col justify-end p-6 overflow-hidden">
            <img src={image1} alt="Women Collection" className="absolute right-0 bottom-0 h-full object-cover" />
            <div className="relative z-10 space-y-3">
              <h3 className="text-2xl font-bold">{t('featured.womens.title')}</h3>
              <p className="text-sm text-gray-300 max-w-[200px]">{t('featured.womens.desc')}</p>
              <button className="border-b border-gray-500 pb-1 font-medium hover:text-gray-400 w-fit">
                {t('featured.shopNow')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="relative bg-black rounded flex flex-col justify-end p-6 overflow-hidden">
              <img src={image2} alt="Speakers" className="absolute inset-0 m-auto object-contain p-6" />
              <div className="relative z-10 space-y-2">
                <h3 className="text-xl font-bold">{t('featured.speakers.title')}</h3>
                <p className="text-xs text-gray-300">{t('featured.speakers.desc')}</p>
                <button className="border-b border-gray-500 pb-1 text-sm font-medium hover:text-gray-400 w-fit">
                    {t('featured.shopNow')}
                </button>
              </div>
            </div>

            <div className="relative bg-black rounded flex flex-col justify-end p-6 overflow-hidden">
              <img src={image3} alt="Perfume" className="absolute inset-0 m-auto object-contain p-6" />
              <div className="relative z-10 space-y-2">
                <h3 className="text-xl font-bold">{t('featured.perfume.title')}</h3>
                <p className="text-xs text-gray-300">{t('featured.perfume.desc')}</p>
                <button className="border-b border-gray-500 pb-1 text-sm font-medium hover:text-gray-400 w-fit">
                    {t('featured.shopNow')}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Section2ForPageHome;