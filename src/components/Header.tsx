'use client'
import { useState } from 'react'
import { ShoppingCart, Menu, X, Phone, MapPin, Info, Home, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const router = useRouter()
    const { cart } = useCart();
    
    // Savatchadagi jami mahsulotlar soni
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">

                    {/* 1. Logo (Chapda) */}
                    <div 
                        onClick={() => router.push('/')} 
                        className="flex items-center gap-2 cursor-pointer active:scale-95 transition-transform"
                    >
                        <div className="bg-red-600 p-1.5 rounded-xl">
                            <ShoppingCart className="text-white" size={18} />
                        </div>
                        <h1 className="text-xl font-black text-slate-900 tracking-tighter italic uppercase">
                            Express<span className="text-red-600 text-2xl">.</span>kg
                        </h1>
                    </div>

                    {/* 2. Actionlar (Qidiruv + Savatcha + Menu) */}
                    <div className="flex items-center gap-2">
                        {/* Qidiruv tugmasi */}
                        <button
                            onClick={() => router.push('/catalog')}
                            className="p-2.5 text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors"
                        >
                            <Search size={22} />
                        </button>

                        {/* Savatcha tugmasi - ENDI ISHLAYDI! */}
                        <button 
                            onClick={() => router.push('/cart')}
                            className="relative p-2.5 bg-slate-100 rounded-2xl active:scale-90 transition-transform"
                        >
                            <ShoppingCart size={22} className="text-slate-800" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* Menu tugmasi */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="p-2.5 bg-slate-900 text-white rounded-2xl active:scale-90 transition-transform"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </header>

            {/* 3. Menyu Bloqi */}
            <div className={`fixed inset-0 z-[100] transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}>
                {/* Orqa fon */}
                <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsOpen(false)}
                />

                {/* O'ngdan chiqadigan oq menyu */}
                <div className={`absolute right-0 top-0 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-in-out p-6 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                    <div className="flex justify-between items-center mb-10">
                        <div className="text-red-600 font-black text-xl italic uppercase">Express</div>
                        <button onClick={() => setIsOpen(false)} className="p-2 bg-slate-100 rounded-xl">
                            <X size={24} className="text-slate-800" />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-3 flex-1">
                        <button 
                            onClick={() => { router.push('/'); setIsOpen(false); }}
                            className="flex items-center gap-4 text-base font-bold text-slate-800 p-4 bg-slate-50 rounded-2xl text-left"
                        >
                            <Home className="text-red-500" size={20} /> Главная
                        </button>
                        <button 
                            onClick={() => { router.push('/about'); setIsOpen(false); }}
                            className="flex items-center gap-4 text-base font-bold text-slate-800 p-4 bg-slate-50 rounded-2xl text-left"
                        >
                            <Info className="text-red-500" size={20} /> О нас
                        </button>
                        <button 
                            onClick={() => { router.push('/catalog'); setIsOpen(false); }}
                            className="flex items-center gap-4 text-base font-bold text-slate-800 p-4 bg-slate-50 rounded-2xl text-left"
                        >
                            <MapPin className="text-red-500" size={20} /> Меню / Филиалы
                        </button>
                    </nav>

                    <div className="mt-auto border-t border-slate-100 pt-6">
                        <a href="tel:+996555123456" className="flex items-center justify-center gap-3 w-full py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-200 active:scale-95 transition-all">
                            <Phone size={20} /> +996 555 123 456
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}