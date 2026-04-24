import React from 'react';
import { useTranslation } from 'react-i18next';
import image from '../assets/icon-delivery.png';
import image1 from '../assets/Icon-Customer service.png';
import image2 from '../assets/Icon-secure.png';

const SectionFooterForPageHome = () => {
    const { t } = useTranslation();

    const features = [
        {
            id: 1,
            title: t('services.delivery.title'),
            description: t('services.delivery.desc'),
            img: image
        },
        {
            id: 2,
            title: t('services.customerService.title'),
            description: t('services.customerService.desc'),
            img: image1
        },
        {
            id: 3,
            title: t('services.guarantee.title'),
            description: t('services.guarantee.desc'),
            img: image2
        },
    ];

    return (
        <div className="max-w-[1350px] mx-auto px-4 py-20 pb-32 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {features.map((item) => (
                    <div key={item.id} className="flex flex-col items-center text-center gap-4">
                        <div className="w-20 h-20 bg-[#2F2E30]/30 rounded-full flex items-center justify-center">
                            <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center">
                                <img src={item.img} alt={item.title} className="w-10 h-10 object-contain" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-xl text-black leading-tight uppercase">
                                {item.title}
                            </h3>
                            <p className="text-sm text-black">
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SectionFooterForPageHome;