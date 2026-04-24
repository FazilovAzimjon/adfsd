    import React, { useEffect, useRef, useState } from "react";
    import { useProductStore } from "../store/Product";
    import { Swiper, SwiperSlide } from "swiper/react";
    import { Navigation } from "swiper/modules";
    import { Link, useNavigate } from "react-router"; 
    import { useTranslation } from "react-i18next";

    import "swiper/css";
    import "swiper/css/navigation";

    const Section3forPageHome = () => {
        const navigate = useNavigate();
        
        const { t } = useTranslation();
        const { products, getProducts, isLoading } = useProductStore() as any;
        const prevRef = useRef(null);
        const nextRef = useRef(null);

        const [seconds, setSeconds] = useState(343196);
        const [favorites, setFavorites] = useState<Record<string, boolean>>({});

        useEffect(() => {
            getProducts();
            const timer = setInterval(() => {
                setSeconds(prev => prev - 1);
            }, 1000);

            return () => clearInterval(timer);
        }, []);

        useEffect(() => {
            const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
            const initialFavorites: Record<string, boolean> = {};
            wishlist.forEach((p: any) => {
                initialFavorites[p.id] = true;
            });
            setFavorites(initialFavorites);
        }, [products]);

        const toggleFavorite = (product: any) => {
            const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
            const isExist = wishlist.find((item: any) => item.id === product.id);
            
            let updatedWishlist;
            if (isExist) {
                updatedWishlist = wishlist.filter((item: any) => item.id !== product.id);
                setFavorites(prev => ({ ...prev, [product.id]: false }));
            } else {
                updatedWishlist = [...wishlist, product];
                setFavorites(prev => ({ ...prev, [product.id]: true }));
            }

            localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
            window.dispatchEvent(new Event("storage"));
        };

        const addToCart = (product: any) => {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]");
            const existing = cart.find((item: any) => item.id === product.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("cartUpdated"));
        };

        const d = Math.floor(seconds / (24 * 3600));
        const h = Math.floor((seconds % (24 * 3600)) / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;

        const format = (num: number) => num.toString().padStart(2, '0');

        if (isLoading) return <div className="text-center py-20">{t('flashSales.loading')}</div>;

        return (
            <div className="max-w-[1350px] mx-auto px-4 py-10 font-sans">
                <div className="flex items-end justify-between mb-10">
                    <div className="flex items-end gap-12">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                                <span className="text-[#DB4444] font-semibold text-sm">{t('flashSales.subtitle')}</span>
                            </div>
                            <h2 className="text-3xl font-semibold tracking-wider text-black">{t('flashSales.title')}</h2>
                        </div>

                        <div className="flex items-center gap-4 mb-1 hidden md:flex">
                            <div className="flex flex-col">
                                <span className="text-[12px] font-medium">{t('flashSales.days')}</span>
                                <span className="text-3xl font-bold">{format(d)}</span>
                            </div>
                            <span className="text-[#E07575] text-2xl font-bold mt-4">:</span>
                            <div className="flex flex-col">
                                <span className="text-[12px] font-medium">{t('flashSales.hours')}</span>
                                <span className="text-3xl font-bold">{format(h)}</span>
                            </div>
                            <span className="text-[#E07575] text-2xl font-bold mt-4">:</span>
                            <div className="flex flex-col">
                                <span className="text-[12px] font-medium">{t('flashSales.minutes')}</span>
                                <span className="text-3xl font-bold">{format(m)}</span>
                            </div>
                            <span className="text-[#E07575] text-2xl font-bold mt-4">:</span>
                            <div className="flex flex-col">
                                <span className="text-[12px] font-medium">{t('flashSales.seconds')}</span>
                                <span className="text-3xl font-bold">{format(s)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button ref={prevRef} className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 5L4 12L11 19M4 12H20" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                        <button ref={nextRef} className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13 5L20 12L13 19M20 12H4" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>

                <Swiper
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={4}
                    onBeforeInit={(swiper) => {
                        // @ts-ignore
                        swiper.params.navigation.prevEl = prevRef.current;
                        // @ts-ignore
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    {products?.map((p: any) => (
                        <SwiperSlide key={p.id}>
                            <div className="group flex flex-col gap-4">
                                <div className="relative bg-[#F5F5F5] rounded-sm h-[250px] flex items-center justify-center overflow-hidden">
                                    {p.hasDiscount && (
                                        <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-[12px] px-3 py-1 rounded-sm z-10">
                                            -{Math.round(((p.price - p.discountPrice) / p.price) * 100)}%
                                        </div>
                                    )}
                                    
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                                        <button 
                                            onClick={() => toggleFavorite(p)}
                                            className={`p-1.5 rounded-full transition-colors shadow-sm ${favorites[p.id] ? 'bg-[#DB4444] text-white' : 'bg-white text-black hover:bg-[#DB4444] hover:text-white'}`}
                                        >
                                            <svg className="w-5 h-5" fill={favorites[p.id] ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                            </svg>
                                        </button>
                                        

                                        <Link 
                                            to={`/product/${p.id}`} 
                                            className="bg-white p-1.5 rounded-full hover:bg-[#DB4444] hover:text-white transition-colors shadow-sm flex items-center justify-center"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                            </svg>
                                        </Link>
                                    </div>

                                    <img 
                                        className="max-h-[160px] w-full object-contain group-hover:scale-110 transition-transform duration-300" 
                                        src={`${import.meta.env.VITE_API_IMAGE}/${p.image}`} 
                                        alt={p.productName} 
                                    />

                                    <button 
                                        onClick={() => addToCart(p)}
                                        className="absolute bottom-0 w-full bg-black text-white py-2.5 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-full group-hover:translate-y-0"
                                    >
                                        {t('flashSales.addToCart')}
                                    </button>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <h3 className="font-semibold text-black truncate">{p.productName}</h3>
                                    <div className="flex gap-3">
                                        <span className="text-[#DB4444] font-medium">${p.hasDiscount ? p.discountPrice : p.price}</span>
                                        {p.hasDiscount && <span className="text-gray-400 line-through">${p.price}</span>}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="flex text-[#FFAD33] text-sm">★★★★★</div>
                                        <span className="text-gray-500 text-[14px] font-semibold">(88)</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="flex justify-center mt-12">
                    <button onClick={() => navigate('/All')} className="bg-[#DB4444] text-white px-12 py-4 rounded-sm hover:bg-[#c03939] transition-colors font-medium">
                        {t('flashSales.viewAll')}
                    </button>
                </div>
            </div>
        );
    };

    export default Section3forPageHome;