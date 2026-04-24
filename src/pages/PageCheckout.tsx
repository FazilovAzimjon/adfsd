import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

const PageCheckout = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(data);
  }, []);

  const subtotal = cart.reduce((acc, item) =>
    acc + (item.hasDiscount ? item.discountPrice : item.price) * item.quantity, 0
  );
  const navigate = useNavigate()
  return (
    <div className="max-w-[1170px] mx-auto px-4 py-20 font-sans">
      <nav className="text-sm text-gray-400 mb-16">
        Home / View Cart / <span className="text-black">CheckOut</span>
      </nav>

      <h1 className="text-4xl font-medium mb-12">Billing Details</h1>

      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">First Name*</p>
            <input type="text" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Street Address*</p>
            <input type="text" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Apartment, floor, etc. (optional)</p>
            <input type="text" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Town/City*</p>
            <input type="text" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Phone Number*</p>
            <input type="text" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Email Address*</p>
            <input type="email" className="w-full bg-[#F5F5F5] p-4 rounded outline-none" />
          </div>
          <label className="flex items-center gap-3 mt-4 cursor-pointer">
            <input type="checkbox" className="w-5 h-5 accent-[#DB4444]" defaultChecked />
            <span className="text-sm">Save this information for faster check-out next time</span>
          </label>
        </div>

        <div className="w-full lg:w-[420px] space-y-8">
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={`${import.meta.env.VITE_API_IMAGE}/${item.image}`}
                    className="w-12 h-12 object-contain"
                    alt=""
                  />
                  <span className="text-base">{item.productName}</span>
                </div>
                <span>${(item.hasDiscount ? item.discountPrice : item.price) * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 border-b border-black/10 pb-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-4">
                <input type="radio" name="pay" className="w-5 h-5 accent-black" />
                <span>Bank</span>
              </div>
            </label>
            <label className="flex items-center gap-4 cursor-pointer">
              <input type="radio" name="pay" className="w-5 h-5 accent-black" defaultChecked />
              <span>Cash on delivery</span>
            </label>
          </div>

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Coupon Code"
              className="flex-1 border border-black p-4 rounded outline-none"
            />
            <button className="bg-[#DB4444] text-white px-8 py-4 rounded font-medium">
              Apply
            </button>
          </div>

          <button onClick={() =>navigate('/Cart')} className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium w-full lg:w-max">
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PageCheckout;