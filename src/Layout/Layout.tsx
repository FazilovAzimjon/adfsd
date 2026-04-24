import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import {
  Heart, ShoppingCart, User, Search,
  SendHorizontal, ShoppingBag, LogOut
} from 'lucide-react'
import image from '../assets/Frame 741.svg'
import image1 from '../assets/Group 1116606595.svg'
import { useTranslation } from 'react-i18next'
import { getDecodedToken } from '../utils/token'

const Layout = () => {
  const { t, i18n } = useTranslation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [wishCount, setWishCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('store_token'));
  const navigate = useNavigate();

  useEffect(() => {
    const updateStatus = () => {
      const savedWish = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishCount(savedWish.length);

      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
      const totalItems = savedCart.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(totalItems);

      setIsLoggedIn(!!localStorage.getItem('store_token'));
    };

    updateStatus();

    window.addEventListener("storage", updateStatus);
    window.addEventListener("wishlistUpdated", updateStatus);
    window.addEventListener("cartUpdated", updateStatus);
    window.addEventListener("authUpdated", updateStatus);

    return () => {
      window.removeEventListener("storage", updateStatus);
      window.removeEventListener("wishlistUpdated", updateStatus);
      window.removeEventListener("cartUpdated", updateStatus);
      window.removeEventListener("authUpdated", updateStatus);
    };
  }, []);

  const changeLang = (value) => {
    i18n.changeLanguage(value);
  };

  const handleLogout = () => {
    localStorage.removeItem('store_token');
    setIsProfileOpen(false);
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("authUpdated"));
    navigate('/Login');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <nav className="border-b border-gray-200 py-4 px-4 relative">
        <div className="max-w-[1350px] mx-auto flex items-center justify-between gap-8">
          <Link to="/">
            <img src={image1} alt="Logo" />
          </Link>

          <div className="hidden md:flex items-center gap-10 font-medium text-black">
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/Contact">{t('nav.contact')}</Link>
            <Link to="/about">{t('nav.about')}</Link>
            {!isLoggedIn && <Link to="/Login">{t('nav.signup')}</Link>}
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
              {isLoggedIn && (
                <>
                  <Link to="/Heart" className="relative">
                    <Heart className="w-6 h-6 cursor-pointer" />
                    {wishCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-[#DB4444] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                        {wishCount}
                      </span>
                    )}
                  </Link>

                  <Link to="/Cart" className="relative cursor-pointer">
                    <ShoppingCart className="w-6 h-6" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-[#DB4444] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  <div className="relative">
                    <div
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className={`p-1 rounded-full cursor-pointer transition-all duration-300 ${isProfileOpen ? 'bg-[#DB4444] text-white' : 'text-black'}`}
                    >
                      <User className="w-6 h-6" />
                    </div>

                    {isProfileOpen && (
                      <div className="absolute right-0 mt-3 w-[225px] bg-black/80 backdrop-blur-lg rounded p-4 text-white z-50 flex flex-col gap-1">
                        <div
                          onClick={() => {
                            setIsProfileOpen(false); const user = getDecodedToken();
                            if (user && user.sid) {
                              navigate(`/account/${user.sid}`)
                            }
                            else {
                              navigate('/Login')
                            }
                          }}
                          className="flex items-center gap-4 py-2 px-1 hover:bg-white/10 rounded transition-all"
                        >
                          <User className="w-6 h-6" />
                          <span className="text-sm font-light">My Account</span>
                        </div>
                        <Link
                          to="/Heart"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-4 py-2 px-1 hover:bg-white/10 rounded transition-all"
                        >
                          <Heart className="w-6 h-6" />
                          <span className="text-sm font-light">Wishlist</span>
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-4 py-2 px-1 hover:bg-white/10 rounded transition-all"
                        >
                          <ShoppingBag className="w-6 h-6" />
                          <span className="text-sm font-light">My Order</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-4 py-2 px-1 hover:bg-white/10 rounded transition-all w-full text-left"
                        >
                          <LogOut className="w-6 h-6" />
                          <span className="text-sm font-light">Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}

              <select
                onChange={(e) => changeLang(e.target.value)}
                value={i18n.language}
                className="border rounded p-1 ml-4 focus:outline-none"
              >
                <option value="en">EN</option>
                <option value="ru">RU</option>
                <option value="tg">TJ</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-[1350px] mx-auto w-full p-4">
        <Outlet />
      </main>

      <footer className="bg-black text-white pt-20 pb-6 w-full mt-auto">
        <div className="max-w-[1350px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold tracking-wider text-white">Exclusive</h2>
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
            <h3 className="text-lg font-medium text-white">{t('footer.support')}</h3>
            <p className="text-sm text-gray-300 leading-6">
              111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.
            </p>
            <p className="text-sm text-gray-300">exclusive@gmail.com</p>
            <p className="text-sm text-gray-300">+88015-88888-9999</p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-white">{t('footer.account')}</h3>
            <Link to="/Acount" className="text-sm text-gray-300 hover:underline">{t('footer.myAccount')}</Link>
            <Link to="/Cart" className="text-sm text-gray-300 hover:underline">{t('footer.cart')}</Link>
            <Link to="/Heart" className="text-sm text-gray-300 hover:underline">{t('footer.wishlist')}</Link>
            <Link to="/" className="text-sm text-gray-300 hover:underline">{t('footer.shop')}</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-white">{t('footer.quickLink')}</h3>
            <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.privacy')}</p>
            <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.terms')}</p>
            <p className="text-sm text-gray-300 hover:underline cursor-pointer">{t('footer.faq')}</p>
            <Link to="/Contact" className="text-sm text-gray-300 hover:underline">{t('nav.contact')}</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-white">{t('footer.social')}</h3>
            <div className="flex gap-6 mt-2">
              <img src={image} alt="" className="cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-900 pt-6 text-center text-gray-600 text-sm">
          <p className="opacity-40">{t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout;