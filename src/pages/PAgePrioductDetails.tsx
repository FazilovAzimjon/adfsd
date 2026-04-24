import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useProductStore } from "../store/Product";

const PAgeProductDetails = () => {
  const { id } = useParams();
  const { product, getProductById, products, getProducts, isLoading } = useProductStore() as any;

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [count, setCount] = useState(1);
  const [favorites, setFavorites] = useState({});

  const loadFavorites = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const initialFavorites = {};
    wishlist.forEach((p) => {
      initialFavorites[String(p.id)] = true;
    });
    setFavorites(initialFavorites);
  };

  useEffect(() => {
    getProductById(id);
    getProducts();
    loadFavorites();
    window.scrollTo(0, 0);

    window.addEventListener("storage", loadFavorites);
    return () => window.removeEventListener("storage", loadFavorites);
  }, [id]);

  const toggleFavorite = (p) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const isExist = wishlist.find((item) => String(item.id) === String(p.id));
    
    let updatedWishlist;
    if (isExist) {
      updatedWishlist = wishlist.filter((item) => String(item.id) !== String(p.id));
    } else {
      updatedWishlist = [...wishlist, p];
    }

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    setFavorites(prev => ({ ...prev, [String(p.id)]: !isExist }));
    window.dispatchEvent(new Event("storage"));
  };

  const addToCart = (p) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item) => item.id === p.id);
    if (existing) {
      existing.quantity += count;
    } else {
      cart.push({ ...p, quantity: count, selectedSize, selectedColor });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (isLoading) return <div className="text-center py-20 font-bold">Loading...</div>;
  if (!product) return <div className="text-center py-20 font-bold text-red-500">Product not found</div>;

  const IMAGE_BASE_URL = import.meta.env.VITE_API_IMAGE;

  return (
    <div className="max-w-[1350px] mx-auto px-4 py-10 font-sans text-black">
      <div className="text-sm mb-10 text-gray-400">
        Account / Gaming / <span className="text-black font-medium">{product.productName}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 mb-20">
        <div className="flex gap-4 flex-1">
          <div className="flex flex-col gap-4">
            {product?.images?.map((i) => (
              <div key={i} className="w-30 h-30 flex items-center justify-center p-2 rounded-sm  hover:border-black cursor-pointer transition-all">
                {product.images ? (
                   <img src={`${IMAGE_BASE_URL}/${i.images}`} alt="" className="object-contain w-full h-full" />
                ) : (
                  <div className="" />
                )}
              </div>
            ))}
          </div>

          <div className="flex-1  rounded-sm flex items-center justify-center p-5">
            {product.images && (
              <img
                src={`${IMAGE_BASE_URL}/${product.images[0].images}`}
                alt={product.productName}
                className="max-h-[400px] object-contain transition-transform hover:scale-105"
              />)}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-3">{product.productName}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex text-[#FFAD33] text-sm">★★★★☆</div>
            <span className="text-gray-400 text-sm">(150 Reviews) | <span className="text-[#00FF66]">In Stock</span></span>
          </div>
          <p className="text-2xl font-medium mb-4">${product.price}.00</p>
          <p className="text-sm leading-relaxed mb-6 pb-6 border-b border-gray-300 text-gray-700">
            {product.description || "High quality product features."}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-lg font-medium">Colours:</span>
            <div className="flex gap-2">
              <button onClick={() => setSelectedColor('blue')} className={`w-5 h-5 rounded-full bg-[#A0BCE0] ${selectedColor === 'blue' ? 'ring-2 ring-black' : ''}`}></button>
              <button onClick={() => setSelectedColor('red')} className={`w-5 h-5 rounded-full bg-[#E07575] ${selectedColor === 'red' ? 'ring-2 ring-black' : ''}`}></button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-lg font-medium">Size:</span>
            <div className="flex gap-3">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button key={size} onClick={() => setSelectedSize(size)} className={`w-10 h-10 border rounded-md ${selectedSize === size ? 'bg-[#DB4444] text-white' : ''}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex border border-gray-400 rounded-md overflow-hidden h-11">
              <button onClick={() => setCount(prev => Math.max(1, prev - 1))} className="px-4 border-r hover:bg-gray-100 transition-colors">-</button>
              <div className="px-8 flex items-center font-bold">{count}</div>
              <button onClick={() => setCount(prev => prev + 1)} className="px-4 bg-[#DB4444] text-white hover:bg-[#c33a3a] transition-colors">+</button>
            </div>
            <button onClick={() => addToCart(product)} className="bg-[#DB4444] text-white px-12 h-11 rounded-md font-medium flex-1 hover:bg-[#c33a3a] transition-colors">Buy Now</button>
            <button 
              onClick={() => toggleFavorite(product)}
              className={`w-11 h-11 border border-gray-400 rounded-md flex items-center justify-center transition-all ${favorites[String(product.id)] ? 'bg-[#DB4444] text-white border-[#DB4444]' : 'hover:bg-gray-50'}`}
            >
              <svg className="w-6 h-6" fill={favorites[String(product.id)] ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
          <span className="text-[#DB4444] font-semibold">Related Items</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products?.slice(0, 4).map((item) => (
            <div key={item.id} className="flex flex-col gap-3 group relative">
              <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                <button
                  onClick={() => toggleFavorite(item)}
                  className={`p-1.5 rounded-full shadow-sm ${favorites[String(item.id)] ? 'bg-[#DB4444] text-white' : 'bg-white text-black'}`}
                >
                  <svg className="w-5 h-5" fill={favorites[String(item.id)] ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </button>
                <Link
                  to={`/product/${item.id}`}
                  className="bg-white p-1.5 rounded-full hover:bg-[#DB4444] hover:text-white transition-colors shadow-sm flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </Link>
              </div>
              <div className="relative bg-[#F5F5F5] h-[250px] flex items-center justify-center rounded-sm overflow-hidden">
                {item.image && (
                  <img src={`${IMAGE_BASE_URL}/${item.image}`} className="max-h-[150px] object-contain" alt={item.productName} />
                )}
                <button onClick={() => addToCart(item)} className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition-all">Add To Cart</button>
              </div>
              <h3 className="font-bold truncate">{item.productName}</h3>
              <div className="text-[#DB4444] font-medium">${item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PAgeProductDetails;