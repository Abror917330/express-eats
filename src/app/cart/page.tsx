'use client'
import { useCart } from '@/context/CartContext'
import { Trash2, MessageCircle, ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
    const { cart, removeFromCart, totalPrice } = useCart();

    const sendOrder = () => {
        // Sening raqaming o'rnatildi ✅
        const phone = "996557779932"; 
        let text = "Новый заказ! 🚀\n\n";

        cart.forEach(item => {
            text += `• ${item.name} (${item.quantity} шт) - ${item.price * item.quantity} с\n`;
        });

        text += `\n💰 Итого: ${totalPrice} сом`;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 pb-24">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href="/catalog" className="p-2 bg-white rounded-xl shadow-sm active:scale-90 transition-transform">
                    <ChevronLeft />
                </Link>
                <h1 className="text-xl font-black italic uppercase text-slate-900">Корзина</h1>
            </div>

            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 opacity-40">
                    <span className="text-6xl mb-4">🍕</span>
                    <p className="italic font-bold">Корзина пуста</p>
                    <Link href="/catalog" className="mt-4 text-red-600 font-black text-sm uppercase underline">
                        Перейти в меню
                    </Link>
                </div>
            ) : (
                <div className="max-w-2xl mx-auto space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-[2rem] flex items-center justify-between shadow-sm border border-slate-100">
                            <div className="flex items-center gap-4">
                                {/* RASM XATOSI TO'G'IRLANDI ✅ */}
                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50">
                                    <img 
                                        src={item.image.src} 
                                        alt={item.name} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                                    <p className="text-xs text-slate-400 font-bold">{item.quantity} x {item.price} с</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => removeFromCart(item.id)} 
                                className="text-red-500 p-3 bg-red-50 rounded-2xl active:scale-90 transition-transform"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}

                    {/* Order Summary */}
                    <div className="bg-slate-900 text-white p-8 rounded-[3rem] mt-10 shadow-xl shadow-slate-200">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="opacity-50 font-bold uppercase text-[10px] tracking-widest">К оплате:</p>
                                <p className="text-3xl font-black italic">{totalPrice} сом</p>
                            </div>
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                💰
                            </div>
                        </div>
                        
                        <button
                            onClick={sendOrder}
                            className="w-full bg-green-500 hover:bg-green-600 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-green-500/20"
                        >
                            <MessageCircle fill="currentColor" size={20} /> Заказать в WhatsApp
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}