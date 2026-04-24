import React from 'react'
import { Link } from 'react-router'
import {
    Heart, ShoppingCart, User, Search,
    SendHorizontal
} from 'lucide-react'
import image from '../assets/Frame 741.svg'
import image1 from '../assets/Group 1116606595.svg'
import { useTranslation } from 'react-i18next'

const NotFoundPage = () => {
    const { t, i18n } = useTranslation();

    const changeLang = (value) => {
        i18n.changeLanguage(value);
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <nav className="border-b border-gray-200 py-4 px-4">
                <div className="max-w-[1350px] mx-auto flex items-center justify-between gap-8">
                    <img src={image1} alt="" className="h-6" />

                    <div className="hidden md:flex items-center gap-10 font-medium text-black">
                        <Link to="/">{t('nav.home')}</Link>
                        <Link to="/contact">{t('nav.contact')}</Link>
                        <Link to="/about">{t('nav.about')}</Link>
                        <Link to="/signup">{t('nav.signup')}</Link>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden lg:block">
                            <input
                                type="text"
                                placeholder={t('nav.search')}
                                className="bg-gray-100 py-2 px-4 pr-10 rounded text-sm w-[240px] focus:outline-none"
                            />
                            <Search className="absolute right-3 top-2 w-5 h-5 text-gray-500 cursor-pointer" />
                        </div>

                        <div className="flex items-center gap-4 text-black">
                            <div className="relative cursor-pointer">
                                <Heart className="w-6 h-6" />
                                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    4
                                </span>
                            </div>
                            <div className="relative cursor-pointer">
                                <ShoppingCart className="w-6 h-6" />
                                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    2
                                </span>
                            </div>
                            <User className="w-6 h-6 cursor-pointer" />
                            <select
                                onChange={(e) => changeLang(e.target.value)}
                                value={i18n.language}
                                className="border rounded p-1 ml-4 text-xs"
                            >
                                <option value="en">EN</option>
                                <option value="ru">RU</option>
                                <option value="tg">TJ</option>
                            </select>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20">
                <h1 className="text-7xl md:text-9xl font-medium tracking-widest text-black mb-6">
                    404 Not Found
                </h1>
                <p className="text-black mb-10">
                    Your visited page not found. You may go home page.
                </p>
                <Link 
                    to="/" 
                    className="bg-[#db4444] text-white px-12 py-4 rounded hover:bg-red-600 transition-colors font-medium"
                >
                    Back to home page
                </Link>
            </main>

            <footer className="bg-black text-white pt-20 pb-6 w-full">
                <div className="max-w-[1350px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-xl font-bold tracking-wider">Exclusive</h2>
                        <h3 className="text-lg font-medium">{t('footer.subscribe')}</h3>
                        <p className="text-sm text-gray-300">{t('footer.offer')}</p>
                        <div className="relative w-full max-w-[220px]">
                            <input
                                type="email"
                                placeholder={t('footer.email')}
                                className="bg-transparent border border-white rounded py-2.5 px-3 text-sm w-full focus:outline-none"
                            />
                            <SendHorizontal className="absolute right-3 top-2.5 w-5 h-5 cursor-pointer" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-medium">{t('footer.support')}</h3>
                        <p className="text-sm text-gray-300 leading-6">
                            111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.
                        </p>
                        <p className="text-sm text-gray-300">exclusive@gmail.com</p>
                        <p className="text-sm text-gray-300">+88015-88888-9999</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-medium">{t('footer.account')}</h3>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.myAccount')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.cart')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.wishlist')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.shop')}</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-medium">{t('footer.quickLink')}</h3>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.privacy')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.terms')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.faq')}</p>
                        <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('nav.contact')}</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-medium">{t('footer.social')}</h3>
                        <div className="flex gap-6 mt-2">
                            <img src={image} alt="" />
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-gray-900 pt-6 text-center text-gray-600 text-sm">
                    <p className="opacity-40">© Copyright Rimel 2022. All right reserved</p>
                </div>
            </footer>
        </div>
    )
}

export default NotFoundPage