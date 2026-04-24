import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router"; 
import { useProductStore } from "../store/Product";
import { useTranslation } from "react-i18next";

const SectionPrevForPageHome = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { products, getProducts, isLoading } = useProductStore() as any;
    const [favorites, setFavorites] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (products.length === 0) {
            getProducts();
        }
    }, [getProducts, products.length]);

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
        window.dispatchEvent(new Event("wishlistUpdated"));
    };

    const addToCart = (product: any) => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existing = cart.find((item: any) => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, selectedSize: 'M', selectedColor: 'blue' });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        window.dispatchEvent(new Event("cartUpdated"));
    };

    if (isLoading) return null;

    return (
        <div className="max-w-[1350px] mx-auto px-4 py-16 font-sans">
            <div className="flex items-center gap-4 mb-5">
                <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                <span className="text-[#DB4444] font-semibold">
                    {t('explore.subtitle')}
                </span>
            </div>
            <h2 className="text-3xl font-bold mb-10 text-black">
                {t('explore.title')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                {products?.slice(0, 8).map((p: any) => (
                    <div key={p.id} className="group flex flex-col gap-4">
                        <div className="relative bg-[#F5F5F5] rounded-sm h-[250px] flex items-center justify-center overflow-hidden">

                            <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                                <button 
                                    onClick={() => toggleFavorite(p)}
                                    className={`p-1.5 rounded-full transition-colors shadow-sm ${favorites[p.id] ? 'bg-[#DB4444] text-white' : 'bg-white text-black hover:bg-[#DB4444] hover:text-white'}`}
                                >
                                    <svg className="w-5 h-5" fill={favorites[p.id] ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </button>
                                <Link to={`/product/${p.id}`} className="bg-white p-1.5 rounded-full text-black hover:bg-[#DB4444] hover:text-white transition-colors shadow-sm">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                    </svg>
                                </Link>
                            </div>

                            <Link to={`/product/${p.id}`} className="w-full h-full flex items-center justify-center p-6">
                                <img
                                    className="max-h-[160px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                    src={`${import.meta.env.VITE_API_IMAGE}/${p.image}`}
                                    alt={p.productName}
                                />
                            </Link>

                            <button 
                                onClick={() => addToCart(p)}
                                className="absolute bottom-0 w-full bg-black text-white py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-sm font-medium"
                            >
                                {t('flashSales.addToCart')}
                            </button>
                        </div>

                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold truncate text-black">{p.productName}</h3>
                            <div className="flex items-center gap-3">
                                <span className="text-[#DB4444] font-bold">${p.price}</span>
                                <div className="flex text-[#FFAD33] text-sm tracking-tighter">★★★★★</div>
                                <span className="text-gray-400 text-sm font-bold">(65)</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-16">
                <button  onClick={() => navigate('/All')} className="bg-[#DB4444] text-white px-12 py-4 rounded-sm hover:bg-[#c03939] transition-colors font-medium">
                    {t('explore.viewAll')}
                </button>
            </div>
        </div>
    );
};

export default SectionPrevForPageHome;