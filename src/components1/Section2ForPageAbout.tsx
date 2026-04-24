import React from 'react'
import { useTranslation } from 'react-i18next'
import { Store, DollarSign, Gift, ShoppingBag } from 'lucide-react'

const Section2ForPageAbout = () => {
  const { t } = useTranslation()

  const statsData = [
    {
      id: 1,
      icon: <Store size={40} />,
      value: '10.5k',
      label: t('about.stats.sellers'),
      active: false,
    },
    {
      id: 2,
      icon: <DollarSign size={40} />,
      value: '33k',
      label: t('about.stats.sales'),
      active: true,
    },
    {
      id: 3,
      icon: <Gift size={40} />,
      value: '45.5k',
      label: t('about.stats.customers'),
      active: false,
    },
    {
      id: 4,
      icon: <ShoppingBag size={40} />,
      value: '25k',
      label: t('about.stats.annual'),
      active: false,
    },
  ]

  return (
    <div className="max-w-[1350px] mx-auto px-4 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {statsData.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col items-center justify-center p-8 border rounded transition-colors duration-300 group ${
              item.active 
                ? 'bg-[#DB4444] border-[#DB4444] text-white shadow-lg' 
                : 'bg-white border-gray-300 text-black hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white'
            }`}
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
              item.active 
                ? 'bg-white/30 border-8 border-white/20' 
                : 'bg-gray-300 border-8 border-gray-200 group-hover:bg-white/30 group-hover:border-white/20'
            }`}>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300 ${
                item.active ? 'bg-white text-black' : 'bg-black text-white group-hover:bg-white group-hover:text-black'
              }`}>
                {item.icon}
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-2">{item.value}</h2>
            <p className="text-center text-sm">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Section2ForPageAbout