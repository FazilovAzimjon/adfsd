import React from 'react'
import { useTranslation } from 'react-i18next' 
import image from '../assets/Side Image.png'

const Section1ForPageAbout = () => {
  const { t } = useTranslation()

  return (
    <div className="max-w-[1350px] mx-auto px-4 py-10 md:py-20">
      <nav className="flex items-center gap-2 text-sm mb-10">
        <span className="text-gray-400">{t('about.home')}</span>
        <span className="text-gray-400">/</span>
        <span className="text-black font-medium">{t('about.breadcrumb')}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="lg:pr-10">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-[0.03em] mb-8 text-black">
            {t('about.title')}
          </h1>
          <div className="space-y-6 text-black leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
        </div>

        <div className="w-full flex justify-end">
          <img 
            src={image} 
            alt="About"
            className="w-full h-auto object-cover rounded-sm"
          />
        </div>
      </div>
    </div>
  )
}

export default Section1ForPageAbout