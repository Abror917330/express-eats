'use client'
import { Zap, Star, ArrowRight, Clock, ShieldCheck, Info } from 'lucide-react'
import Link from 'next/link'
import { PRODUCTS } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import imgbanner from '../../public/image copy 15.png'

export default function Home() {
  // Eng mashhur 4 ta mahsulotni tanlab olish (masalan, dastlabki 4 tasi)
  const popularProducts = PRODUCTS.slice(0, 4);

  return (
    <main className="min-h-screen pb-24 bg-slate-50">

{/* 1. ASOSIY AKSIYA BANNERI */}
      <section className="px-4 pt-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative w-full h-64 md:h-[450px] bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl group">
            
            {/* 1. FON RASMI */}
            <img 
              src={imgbanner.src} 
              alt="Banner" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />

            {/* 2. GRADIENT OVERLAY (Yozuvlar yaxshi ko'rinishi uchun) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* 3. KONTENT */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <div className="max-w-2xl">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase mb-4 shadow-lg shadow-yellow-400/20">
                  <Zap size={14} fill="currentColor" /> Акция недели
                </div>

                {/* Sarlavha */}
                <h2 className="text-white text-3xl md:text-6xl font-black leading-[1.1] mb-6 tracking-tighter uppercase italic">
                  Вкус, который <br /> вы полюбите!
                </h2>

                {/* Tugma (Button) */}
                <Link 
                  href="/catalog" 
                  className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-black text-xs md:text-sm uppercase tracking-[0.1em] transition-all active:scale-95 shadow-xl shadow-red-600/30 w-fit"
                >
                  Перейти в меню
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* 4. DEKORATIV ELEMENT (Chekka qismidagi chegirma matni) */}
            <div className="absolute top-8 right-8 hidden md:block">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-white/30 flex items-center justify-center rotate-12">
                <span className="text-white font-black text-center text-xs leading-none">
                  СКИДКА <br /> <span className="text-2xl">-20%</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MINI-AKSIYALAR (Horizontal Scroll) */}
      <section className="mt-8 px-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-4 min-w-max pb-4">
          {[
            { t: 'Бесплатная доставка', d: 'От 1000 сом', c: 'bg-green-600' },
            { t: 'Подарок к заказу', d: 'При покупке пиццы', c: 'bg-orange-500' },
            { t: '-50% на десерты', d: 'После 20:00', c: 'bg-purple-600' }
          ].map((item, i) => (
            <div key={i} className={`${item.c} p-5 rounded-[2rem] text-white w-60 shadow-lg shadow-slate-200`}>
              <h4 className="font-black text-sm mb-1 uppercase tracking-tighter">{item.t}</h4>
              <p className="text-[10px] opacity-80 font-bold">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR SECTION (Haqiqiy mahsulotlar bilan) */}
      <section className="max-w-6xl mx-auto px-4 mt-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Популярное</h2>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Бестселлеры недели</p>
          </div>
          <Link href="/catalog" className="text-red-600 font-bold text-xs flex items-center gap-1 bg-white border border-slate-100 px-4 py-2 rounded-2xl shadow-sm active:scale-95 transition-all">
            Меню <ArrowRight size={14} />
          </Link>
        </div>

        {/* Bu yerda ProductCard komponentini ishlatamiz */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. AFZALLIKLARIMIZ */}
      <section className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[2.5rem] flex items-center gap-4 border border-slate-100">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <h4 className="font-black text-sm text-slate-800 uppercase">30 минут</h4>
            <p className="text-[10px] text-slate-400 font-bold">Быстрая доставка по городу</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2.5rem] flex items-center gap-4 border border-slate-100">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h4 className="font-black text-sm text-slate-800 uppercase">Качество</h4>
            <p className="text-[10px] text-slate-400 font-bold">Только свежие продукты</p>
          </div>
        </div>
      </section>

      {/* 5. BIZ HAQIMIZDA (ABOUT US) SECTION */}
      <section className="max-w-6xl mx-auto px-4 mt-12">
        <div className="bg-white rounded-[3rem] p-8 border border-slate-100 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          {/* Rasm bloki */}
          <div className="w-full md:w-1/2 aspect-video md:aspect-square bg-slate-100 rounded-[2rem] overflow-hidden flex items-center justify-center relative">
            {/* <img src="/about.jpg" className="w-full h-full object-cover" /> */}
            <div className="text-slate-300 font-black italic uppercase tracking-tighter text-center">
              Photo of our team <br /> or kitchen
            </div>
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-2xl">
              <p className="text-[10px] font-black text-slate-900 uppercase">Since 2024</p>
            </div>
          </div>

          {/* Matn bloki */}
          <div className="w-full md:w-1/2 space-y-4">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase">
              <Info size={14} /> О нашей компании
            </div>
            <h3 className="text-3xl font-black text-slate-900 leading-tight">
              Готовим с любовью <br /> для каждого гостя
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              Мы начали свой путь как маленькая кухня в Бишкеке. Сегодня мы доставляем радость и вкусную еду сотням довольных клиентов каждый день. Мы используем только локальные продукты и авторские рецепты.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200">
              Узнать больше <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}