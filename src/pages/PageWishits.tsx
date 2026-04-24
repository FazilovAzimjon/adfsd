import React, { useEffect, useState } from 'react';
import { Trash2, ShoppingCart } from 'lucide-react';

const PageWishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(saved);
  }, []);

  const removeItem = (id: string) => {
    const updated = wishlist.filter((item: any) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage")); 
  };

  return (
    <div className="max-w-[1350px] mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-xl font-medium text-black">
            Wishlist ({wishlist.length})
        </h2>
        <button className="border border-gray-300 px-10 py-3 rounded hover:bg-gray-50 transition-colors">
            Move All To Bag
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlist.map((p: any) => (
          <div key={p.id} className="group flex flex-col gap-4">
            <div className="relative bg-[#F5F5F5] rounded-sm h-[250px] flex items-center justify-center overflow-hidden">
              {p.hasDiscount && (
                <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-[12px] px-3 py-1 rounded-sm">
                  -{Math.round(((p.price - p.discountPrice) / p.price) * 100)}%
                </div>
              )}
              
              <button 
                onClick={() => removeItem(p.id)}
                className="absolute top-3 right-3 bg-white p-1.5 rounded-full hover:bg-[#DB4444] hover:text-white transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>

              <img 
                className="max-h-[160px] object-contain" 
                src={`${import.meta.env.VITE_API_IMAGE}/${p.image}`} 
                alt={p.productName} 
              />

              <button className="absolute bottom-0 w-full bg-black text-white py-2 flex items-center justify-center gap-2 text-sm">
                <ShoppingCart className="w-4 h-4" /> Add To Cart
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-semibold text-black">{p.productName}</h3>
              <div className="flex gap-3">
                <span className="text-[#DB4444] font-medium">${p.hasDiscount ? p.discountPrice : p.price}</span>
                {p.hasDiscount && <span className="text-gray-400 line-through">${p.price}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageWishlist;