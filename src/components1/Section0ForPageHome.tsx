import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import image from '../assets/hero_endframe__cvklg0xk3w6e_large 2.svg';
import 'swiper/css';
import 'swiper/css/pagination';

const Section0ForPageHome = () => {
    const { t } = useTranslation();

    const categories = [
        { name: t('home.categories.womansFashion'), hasSub: true },
        { name: t('home.categories.mensFashion'), hasSub: true },
        { name: t('home.categories.electronics'), hasSub: false },
        { name: t('home.categories.homeLifestyle'), hasSub: false },
        { name: t('home.categories.medicine'), hasSub: false },
        { name: t('home.categories.sportsOutdoor'), hasSub: false },
        { name: t('home.categories.babysToys'), hasSub: false },
        { name: t('home.categories.groceriesPets'), hasSub: false },
        { name: t('home.categories.healthBeauty'), hasSub: false },
    ];

    const slides = [
        { id: 1, title: t('home.hero.iphone'), discount: t('home.hero.discount') },
        { id: 2, title: t('home.hero.iphone'), discount: t('home.hero.discount') },
        { id: 3, title: t('home.hero.iphone'), discount: t('home.hero.discount') }
    ];

    return (
        <div className="max-w-[1350px] mx-auto px-4 font-sans pb-10">
            <div className="flex flex-col md:flex-row">
                <aside className="w-full md:w-[250px] pt-10 pb-4 md:border-r border-gray-100 md:pr-4 flex-shrink-0">
                    <ul className="space-y-4">
                        {categories.map((category, index) => (
                            <li key={index} className="group cursor-pointer flex items-center justify-between text-black hover:text-[#DB4444] transition-colors">
                                <span className="text-[16px]">{category.name}</span>
                                {category.hasSub && (
                                    <svg width="8" height="13" viewBox="0 0 8 13" fill="none" className="stroke-black group-hover:stroke-[#DB4444] transition-colors" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 1.5L6.5 6.5L1 11.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                )}
                            </li>
                        ))}
                    </ul>
                </aside>

                <main className="flex-grow pt-10 md:pl-10 overflow-hidden">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={0}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        className="h-[344px] rounded-sm bg-black text-white"
                    >
                        {slides.map((slide) => (
                            <SwiperSlide key={slide.id}>
                                <div className="flex items-center justify-between px-8 md:px-16 h-full relative">
                                    <div className="w-full md:w-1/2 flex flex-col gap-5 z-10">
                                        <div className="flex items-center gap-6">
                                            <svg width="40" height="49" viewBox="0 0 40 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M34.218 24.33c.06 6.84 5.958 9.138 6.066 9.186-.06.27-1.02 3.492-3.324 6.882-2 2.928-4.068 5.85-7.326 5.91-.06.012-.132.012-.204.012-3.144 0-4.152-1.92-7.752-1.92-3.606 0-4.746 1.896-7.734 1.956-.06 0-.126 0-.192 0-3.168-.06-5.592-3.21-7.59-6.09-4.086-5.88-7.206-16.596-3.03-23.826 2.076-3.582 5.766-5.856 9.762-5.91.066 0 .138 0 .216 0 2.85 0 5.484 1.986 7.23 1.986 1.74 0 4.968-2.388 8.358-2.046 1.416.06 5.4 0 7.914 3.666-.21.126-4.704 2.73-4.644 8.202zM28.01 10.608c-1.89 2.226-4.596 3.666-7.014 3.51-.3-.264-.594-.6-.876-.996-1.902-2.316-1.578-5.268-.018-7.464 1.944-2.298 4.71-3.672 6.942-3.516.324.324.63.708.894 1.152 1.896 2.31 1.572 5.25.072 1.314z" fill="white" />
                                            </svg>
                                            <span className="text-[16px]">{slide.title}</span>
                                        </div>
                                        <h1 className="text-3xl md:text-5xl font-semibold leading-tight md:leading-[60px] tracking-wide">
                                          {slide.discount}
                                        </h1>
                                        <a href="#" className="flex items-center gap-3 group mt-2 w-fit">
                                            <span className="text-[16px] font-medium border-b border-white group-hover:text-[#DB4444] group-hover:border-[#DB4444] transition-colors pb-1">
                                                {t('home.hero.shopNow')}
                                            </span>
                                            <svg width="19" height="16" viewBox="0 0 19 16" fill="none" className="stroke-white group-hover:stroke-[#DB4444] transition-colors" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1.5 8H17.5M17.5 8L10.5 1M17.5 8L10.5 15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </a>
                                    </div>
                                    <div className="absolute right-0 md:right-16 top-1/2 -translate-y-1/2 opacity-50 md:opacity-100">
                                        <img
                                            src={image}
                                            alt="Product"
                                            className="max-h-[280px] md:max-h-[320px] object-contain"
                                        />
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </main>
            </div>
        </div>
    );
}

export default Section0ForPageHome;