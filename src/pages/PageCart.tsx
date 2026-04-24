import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';

const PageCart = () => {
    const [cart, setCart] = useState([]);

    const loadCart = () => {
        const data = JSON.parse(localStorage.getItem("cart") || "[]");
        setCart(data);
    };
    const navigate = useNavigate()
    useEffect(() => {
        loadCart();
        window.addEventListener("cartUpdated", loadCart);
        return () => window.removeEventListener("cartUpdated", loadCart);
    }, []);

    const updateQty = (id, delta) => {
        const updated = cart.map(item =>
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        );
        saveCart(updated);
    };

    const removeItem = (id) => {
        const updated = cart.filter(item => item.id !== id);
        saveCart(updated);
    };

    const saveCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
        window.dispatchEvent(new Event("cartUpdated"));
    };

    const subtotal = cart.reduce((acc, item) =>
        acc + (item.hasDiscount ? item.discountPrice : item.price) * item.quantity, 0
    );

    return (
        <div className="max-w-[1170px] mx-auto py-20 px-4 font-sans text-black">
            <div className="text-sm text-gray-400 mb-16">
                Home / <span className="text-black">Cart</span>
            </div>

            <div className="overflow-x-auto mb-6">
                <table className="w-full border-separate border-spacing-y-6">
                    <thead>
                        <tr className="bg-white shadow-[0px_1px_13px_rgba(0,0,0,0.05)] rounded">
                            <th className="text-left p-6 font-normal">Product</th>
                            <th className="text-left p-6 font-normal">Price</th>
                            <th className="text-left p-6 font-normal">Quantity</th>
                            <th className="text-left p-6 font-normal">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map(item => (
                            <tr key={item.id} className="bg-white shadow-[0px_1px_13px_rgba(0,0,0,0.05)] rounded group">
                                <td className="p-6 flex items-center gap-4 relative">
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="absolute top-4 left-4 bg-[#DB4444] text-white rounded-full w-5 h-5 text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                    >✕</button>
                                    <div className="w-12 h-12 flex items-center justify-center">
                                        <img
                                            src={`${import.meta.env.VITE_API_IMAGE}/${item.image}`}
                                            className="max-h-full max-w-full object-contain"
                                            alt=""
                                        />
                                    </div>
                                    <span className="text-base truncate max-w-[200px]">{item.productName}</span>
                                </td>
                                <td className="p-6">${item.hasDiscount ? item.discountPrice : item.price}</td>
                                <td className="p-6">
                                    <div className="border-[1.5px] border-black/30 rounded py-2 px-3 w-16 flex justify-between items-center">
                                        <span className="text-base">{item.quantity.toString().padStart(2, '0')}</span>
                                        <div className="flex flex-col text-[10px] leading-tight">
                                            <button onClick={() => updateQty(item.id, 1)}>▲</button>
                                            <button onClick={() => updateQty(item.id, -1)}>▼</button>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6 font-medium">${(item.hasDiscount ? item.discountPrice : item.price) * item.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between mt-6 mb-20">
                <Link to="/" className="border border-black/50 px-12 py-4 font-medium rounded hover:bg-black hover:text-white transition-all">
                    Return To Shop
                </Link>
                <button className="border border-black/50 px-12 py-4 font-medium rounded hover:bg-black hover:text-white transition-all">
                    Update Cart
                </button>
            </div>

            <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                <div className="flex gap-4 w-full lg:w-auto">
                    <input
                        type="text"
                        placeholder="Coupon Code"
                        className="border border-black rounded py-4 px-6 w-full lg:w-72 focus:outline-none"
                    />
                    <button className="bg-[#DB4444] text-white px-10 py-4 rounded font-medium hover:bg-[#c03939] transition-all">
                        Apply Coupon
                    </button>
                </div>

                <div className="border-[1.5px] border-black rounded-md p-8 w-full lg:w-[470px]">
                    <h3 className="text-xl font-medium mb-8">Cart Total</h3>
                    <div className="flex justify-between border-b border-black/20 pb-4 mb-4">
                        <span>Subtotal:</span>
                        <span>${subtotal}</span>
                    </div>
                    <div className="flex justify-between border-b border-black/20 pb-4 mb-4">
                        <span>Shipping:</span>
                        <span>Free</span>
                    </div>
                    <div className="flex justify-between mb-8">
                        <span>Total:</span>
                        <span className="text-lg font-bold">${subtotal}</span>
                    </div>
                    <div className="flex justify-center">
                        <button onClick={() =>navigate('/Checkout')} className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#c03939] transition-all">
                            Procees to checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageCart;