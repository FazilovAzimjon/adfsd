import React from "react"
import { Mail, Phone } from "lucide-react"
import { useTranslation } from "react-i18next"

const PageContact = () => {
    const { t } = useTranslation()

    return (
        <section className="max-w-[1350px] bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <p className="mb-8 text-sm text-gray-400">{t('contact.breadcrumb')}</p>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                            <div className="pb-8">
                                <div className="mb-4 flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500">
                                        <Phone className="h-5 w-5 text-white" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {t('contact.callToUs')}
                                    </h3>
                                </div>

                                <div className="space-y-3 text-sm leading-6 text-gray-500">
                                    <p>{t('contact.callStatus')}</p>
                                    <p>{t('contact.phone')}: +8801611112222</p>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-8">
                                <div className="mb-4 flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500">
                                        <Mail className="h-5 w-5 text-white" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {t('contact.writeToUs')}
                                    </h3>
                                </div>

                                <div className="space-y-3 text-sm leading-6 text-gray-500">
                                    <p>{t('contact.writeStatus')}</p>
                                    <p>{t('contact.emails')}: customer@exclusive.com</p>
                                    <p>{t('contact.emails')}: support@exclusive.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <input
                                        type="text"
                                        placeholder={t('contact.namePlaceholder')}
                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                                    />

                                    <input
                                        type="email"
                                        placeholder={t('contact.emailPlaceholder')}
                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                                    />

                                    <input
                                        type="tel"
                                        placeholder={t('contact.phonePlaceholder')}
                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                                    />
                                </div>

                                <textarea
                                    placeholder={t('contact.messagePlaceholder')}
                                    rows={8}
                                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                                />

                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        className="rounded-xl bg-red-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-red-600"
                                    >
                                        {t('contact.sendBtn')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PageContact