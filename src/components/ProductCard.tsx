'use client'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { Plus, Minus, ShoppingCart, X } from 'lucide-react'

export default function ProductCard({ product }: { product: any }) {
    const { addToCart } = useCart();
    const [showModal, setShowModal] = useState(false);
    const [count, setCount] = useState(1);

    const handleAdd = () => {
        for (let i = 0; i < count; i++) {
            addToCart(product);
        }
        setShowModal(false);
        setCount(1);
    };

    return (
        <>
            {/* ASOSIY KARTOCHKA */}
            <div
                onClick={() => setShowModal(true)}
                className="bg-white p-3 rounded-[2.5rem] shadow-sm border border-slate-50 active:scale-95 transition-all cursor-pointer group"
            >
                <div className="relative w-full aspect-square bg-slate-50 rounded-[2rem] mb-3 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
                    {/* TO'G'IRLANDI: {product.image} o'rniga <img> keldi */}
                    <img 
                        src={product.image.src} 
                        alt={product.name} 
                        className="w-full h-full object-cover"
                    />
                </div>
                <h3 className="font-bold text-slate-800 text-sm mb-2 px-1 line-clamp-1">{product.name}</h3>
                <div className="flex justify-between items-center bg-slate-50 p-1 rounded-2xl">
                    <span className="font-black text-slate-900 pl-2 text-sm">{product.price} с</span>
                    <div className="bg-red-600 text-white p-2 rounded-xl">
                        <Plus size={16} />
                    </div>
                </div>
            </div>

            {/* MODAL (OYNATCHA) */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />

                    <div className="relative bg-white w-full max-w-md rounded-t-[3rem] md:rounded-[3rem] p-8 animate-in slide-in-from-bottom duration-300">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute right-6 top-6 p-2 bg-slate-100 rounded-full"
                        >
                            <X size={20} />
                        </button>

                        {/* TO'G'IRLANDI: Modal ichidagi rasm ham <img> bo'ldi */}
                        <div className="w-40 h-40 mx-auto mb-6 overflow-hidden rounded-3xl">
                            <img 
                                src={product.image.src} 
                                alt={product.name} 
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase italic">{product.name}</h2>
                        <p className="text-slate-500 text-sm mb-8 leading-relaxed">{product.desc}</p>

                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4 bg-slate-100 p-2 rounded-2xl">
                                <button
                                    onClick={() => count > 1 && setCount(count - 1)}
                                    className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm active:scale-90"
                                >
                                    <Minus size={20} />
                                </button>
                                <span className="font-black text-xl w-6 text-center">{count}</span>
                                <button
                                    onClick={() => setCount(count + 1)}
                                    className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm active:scale-90"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                            <div className="text-right">
                                <p className="text-slate-400 text-xs font-bold uppercase">Цена:</p>
                                <p className="text-2xl font-black text-red-600">{product.price * count} с</p>
                            </div>
                        </div>

                        <button
                            onClick={handleAdd}
                            className="w-full bg-red-600 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-red-200 active:scale-95 transition-all"
                        >
                            <ShoppingCart size={20} /> Добавить в корзину
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}