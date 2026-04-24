import React, { useEffect, useState } from "react";
import { useProductStore } from "../store/Product";
import { useCategoryStore } from "../store/Brand"; 
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";

const PageAllProduct = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const { products, getProducts, isLoading } = useProductStore() as any;
    const { categories, getCategories } = useCategoryStore() as any; 
    
    const [searchQuery, setSearchQuery] = useState("");
    const [priceRange, setPriceRange] = useState({ min: 0, max: 999999 });
    const [sortBy, setSortBy] = useState("popularity");
    
    const queryParams = new URLSearchParams(location.search);
    const [selectedCategory, setSelectedCategory] = useState(queryParams.get("cat") || "All");

    useEffect(() => {
        getProducts();
        getCategories();
    }, []);

    useEffect(() => {
        const cat = new URLSearchParams(location.search).get("cat");
        setSelectedCategory(cat || "All");
    }, [location.search]);

    const filteredAndSortedProducts = products
        ?.filter((p: any) => {
            const matchesSearch = p.productName.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPrice = p.price >= priceRange.min && p.price <= priceRange.max;

            const matchesCategory =
                selectedCategory === "All" ||
                p.categoryName?.toLowerCase().includes(selectedCategory.toLowerCase());

            return matchesSearch && matchesPrice && matchesCategory;
        })
        .sort((a: any, b: any) => {
            if (sortBy === "priceLow") return a.price - b.price;
            if (sortBy === "priceHigh") return b.price - a.price;
            if (sortBy === "nameAZ") return a.productName.localeCompare(b.productName);
            if (sortBy === "nameZA") return b.productName.localeCompare(a.productName);
            return 0;
        });

    if (isLoading) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="max-w-[1350px] mx-auto px-4 py-10 font-sans text-[#1C1C1C]">
            {/* Breadcrumbs */}
            <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2">
                <Link to="/" className="hover:text-black">Home</Link>
                <span>/</span>
                <span className="text-black font-normal">Explore Our Products</span>
            </nav>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Filter */}
                <aside className="w-full lg:w-64 shrink-0">
                    <div className="space-y-6">
                        
                        {/* Category Section */}
                        <div className="border-b border-gray-100 pb-6">
                            <div className="flex justify-between items-center mb-4 cursor-pointer">
                                <h3 className="font-medium text-base">Category</h3>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
                            </div>
                            <ul className="space-y-3 text-[15px] text-gray-500">
                                <li 
                                    className={`cursor-pointer transition-colors ${selectedCategory === "All" ? 'text-[#DB4444] font-medium' : 'hover:text-[#DB4444]'}`}
                                    onClick={() => setSelectedCategory("All")}
                                >
                                    All products
                                </li>
                                {categories?.map((cat: any) => (
                                    <li 
                                        key={cat.id} 
                                        className={`cursor-pointer transition-colors ${selectedCategory === cat.categoryName ? 'text-[#DB4444] font-medium' : 'hover:text-black'}`}
                                        onClick={() => setSelectedCategory(cat.categoryName)}
                                    >
                                        {cat.categoryName}
                                    </li>
                                ))}
                                <li className="text-[#DB4444] cursor-pointer text-sm pt-1">See all</li>
                            </ul>
                        </div>

                        {/* Brands Section (Static for Design) */}
                        <div className="border-b border-gray-100 pb-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-medium text-base">Brands</h3>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
                            </div>
                            <div className="space-y-3">
                                {['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'].map(brand => (
                                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" className="w-5 h-5 border-gray-300 rounded accent-[#DB4444]" />
                                        <span className="text-gray-600 group-hover:text-black">{brand}</span>
                                    </label>
                                ))}
                                <p className="text-[#DB4444] text-sm cursor-pointer pt-1">See all</p>
                            </div>
                        </div>

                        {/* Price Range Section */}
                        <div className="border-b border-gray-100 pb-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-medium text-base">Price range</h3>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
                            </div>
                            {/* Visual Slider Placeholder */}
                            <div className="px-2 mb-6">
                                <div className="h-1 bg-gray-200 rounded-full relative">
                                    <div className="absolute h-full bg-[#DB4444] left-0 right-1/4"></div>
                                    <div className="absolute w-4 h-4 bg-white border-2 border-[#DB4444] rounded-full -top-1.5 left-0"></div>
                                    <div className="absolute w-4 h-4 bg-white border-2 border-[#DB4444] rounded-full -top-1.5 right-1/4"></div>
                                </div>
                            </div>
                            <div className="flex gap-3 items-center">
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 uppercase">Min</label>
                                    <input 
                                        type="number" 
                                        value={priceRange.min}
                                        className="w-full border border-gray-200 p-2 rounded-md text-sm outline-none focus:border-[#DB4444]"
                                        onChange={(e) => setPriceRange({...priceRange, min: +e.target.value})}
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 uppercase">Max</label>
                                    <input 
                                        type="number" 
                                        value={priceRange.max}
                                        className="w-full border border-gray-200 p-2 rounded-md text-sm outline-none focus:border-[#DB4444]"
                                        onChange={(e) => setPriceRange({...priceRange, max: +e.target.value})}
                                    />
                                </div>
                            </div>
                            <button className="w-full mt-4 py-2 border border-[#DB4444] text-[#DB4444] rounded-md hover:bg-[#DB4444] hover:text-white transition-all text-sm font-medium">
                                Apply
                            </button>
                        </div>

                        {/* Condition Section */}
                        <div className="border-b border-gray-100 pb-6">
                            <h3 className="font-medium text-base mb-4">Condition</h3>
                            <div className="space-y-3">
                                {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond, idx) => (
                                    <label key={cond} className="flex items-center gap-3 cursor-pointer group">
                                        <input type="radio" name="condition" defaultChecked={idx===0} className="w-5 h-5 accent-[#DB4444]" />
                                        <span className="text-gray-600 group-hover:text-black">{cond}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Ratings Section */}
                        <div className="pb-6">
                            <h3 className="font-medium text-base mb-4">Ratings</h3>
                            {[5, 4, 3, 2].map((star) => (
                                <label key={star} className="flex items-center gap-3 mb-3 cursor-pointer group">
                                    <input type="checkbox" className="w-5 h-5 border-gray-300 rounded accent-[#DB4444]" />
                                    <div className="flex text-[#FFAD33] gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className={`w-4 h-4 ${i < star ? 'fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        ))}
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
                        <h2 className="text-xl font-bold tracking-tight">Total Products ({filteredAndSortedProducts?.length})</h2>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500 whitespace-nowrap">Sort by:</span>
                            <select 
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="border border-gray-200 p-2 px-4 rounded-md outline-none bg-gray-50 text-sm focus:border-[#DB4444] transition-all cursor-pointer"
                            >
                                <option value="popularity">Popularity</option>
                                <option value="nameAZ">Name: A to Z</option>
                                <option value="nameZA">Name: Z to A</option>
                                <option value="priceLow">Price: Low to High</option>
                                <option value="priceHigh">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
                        {filteredAndSortedProducts?.map((p: any) => (
                            <div key={p.id} className="group flex flex-col">
                                <div className="relative bg-[#F5F5F5] rounded-md h-[280px] flex items-center justify-center overflow-hidden">
                                    <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
                                        <Link to={`/product/${p.id}`} className="bg-white p-2 rounded-full hover:bg-[#DB4444] hover:text-white shadow-sm transition-all">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                        </Link>
                                    </div>
                                    <img 
                                        className="max-h-[180px] w-[80%] object-contain group-hover:scale-105 transition-transform duration-500" 
                                        src={`${import.meta.env.VITE_API_IMAGE}/${p.image}`} 
                                        alt={p.productName} 
                                    />
                                    <button className="absolute bottom-0 w-full bg-black text-white py-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                        Add To Cart
                                    </button>
                                </div>
                                <div className="mt-4 space-y-1">
                                    <h3 className="font-semibold text-base text-black truncate group-hover:text-[#DB4444] transition-colors">{p.productName}</h3>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[#DB4444] font-bold text-lg">${p.price}</span>
                                        <div className="flex text-[#FFAD33] scale-75 origin-left">
                                             {[...Array(5)].map((_, i) => (
                                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                             ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filteredAndSortedProducts?.length === 0 && (
                            <div className="col-span-full text-center py-20 bg-gray-50 rounded-lg">
                                <p className="text-gray-500">No products found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageAllProduct;