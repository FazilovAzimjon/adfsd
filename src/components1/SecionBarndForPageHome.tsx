import React, { useEffect } from "react";
import { useCategoryStore } from "../store/Brand";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const SecionBarndForPageHome = () => {
  const { t } = useTranslation();
  const { categories, getCategories, isLoading } = useCategoryStore() as any;

  useEffect(() => {
    getCategories();
  }, []);

  if (isLoading) return <p className="text-center py-10">Loading categories...</p>;

  return (
    <div className="max-w-[1350px] mx-auto py-20 px-4">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
        <span className="text-[#DB4444] font-semibold text-base">{t('promo.categories')}</span>
      </div>
      
      <div className="flex justify-between items-end mb-14">
        <h2 className="text-4xl font-semibold tracking-wider text-black">
          {t('nav.search') === "Что вы ищете?" ? "По категориям" : "Browse By Category"}
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-7">
        {categories?.map((item: any) => (
          <Link
            to={`/All?cat=${encodeURIComponent(item.categoryName)}`} 
            key={item.id}
            className="group border border-gray-300 rounded-[4px] flex flex-col items-center justify-center h-[145px] transition-all cursor-pointer hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white text-black"
          >
            <div className="mb-4">
              <img
                src={`${import.meta.env.VITE_API_IMAGE}/${item.categoryImage}`}
                alt={item.categoryName}
                className="w-14 h-14 object-contain transition-all group-hover:brightness-0 group-hover:invert"
              />
            </div>
            <h3 className="text-base font-normal tracking-wide">{item.categoryName}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SecionBarndForPageHome;