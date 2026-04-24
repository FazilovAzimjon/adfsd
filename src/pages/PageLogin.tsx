import React from 'react';
import { Link, useNavigate } from 'react-router';
import { UseLogin } from '../store/Login';
import { useTranslation } from 'react-i18next';

const PageLogin = () => {
    const { t } = useTranslation();
    const navigat = useNavigate();
    const { Getlogin } = UseLogin();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const obj = {
            userName: e.target.username.value,
            password: e.target.password.value,
        };
        const res = await Getlogin(obj);
        if (res) {
            window.dispatchEvent(new Event("authUpdated"));
            navigat('/');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-white p-4 font-sans">
            <div className="w-full max-w-[370px]">
                <h1 className="text-3xl font-medium tracking-wide text-black mb-2">
                    {t('auth.loginTitle')}
                </h1>
                <p className="text-base text-black mb-10">
                    {t('auth.details')}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500 transition-all">
                            {t('auth.emailOrPhone')}
                        </label>
                        <input
                            name="username"
                            type="text"
                            required
                            className="w-full border border-gray-300 rounded-sm px-4 py-4 text-gray-700 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        />
                    </div>

                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500 transition-all">
                            {t('auth.password')}
                        </label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="w-full border border-gray-300 rounded-sm px-4 py-4 text-gray-700 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        />
                    </div>

                    <div className="flex flex-col gap-4 mt-6">
                        <button
                            type="button"
                            onClick={() => navigat('/Singup')}
                            className="w-full border border-gray-300 hover:bg-gray-50 text-black font-medium py-4 rounded-sm transition-colors"
                        >
                            {t('auth.register')}
                        </button>
                        <button
                            type="submit"
                            className="w-full bg-[#DB4444] hover:bg-[#c03939] text-white font-medium py-4 rounded-sm transition-colors"
                        >
                            {t('auth.loginBtn')}
                        </button>
                    </div>

                    <div className="flex justify-center pt-2">
                        <Link to={"/Singup"} className="text-sm text-gray-600 underline">
                            {t('auth.forgotPassword')}
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PageLogin;