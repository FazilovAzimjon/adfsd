import React from 'react'
import { useTranslation } from 'react-i18next'
import { Truck, Headphones, ShieldCheck } from 'lucide-react'

const Section4ForPageAbout = () => {
  const { t } = useTranslation()

  const features = [
    {
      id: 1,
      icon: <Truck size={40} />,
      title: t('about.features.delivery.title'),
      description: t('about.features.delivery.desc'),
    },
    {
      id: 2,
      icon: <Headphones size={40} />,
      title: t('about.features.service.title'),
      description: t('about.features.service.desc'),
    },
    {
      id: 3,
      icon: <ShieldCheck size={40} />,
      title: t('about.features.guarantee.title'),
      description: t('about.features.guarantee.desc'),
    },
  ]

  return (
    <div className="max-w-[1350px] mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map((feature) => (
          <div key={feature.id} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-gray-300 border-8 border-gray-200 flex items-center justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-white">
                {feature.icon}
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-2 tracking-wider">
              {feature.title}
            </h3>
            <p className="text-sm text-black">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Section4ForPageAbout