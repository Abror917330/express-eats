'use client'

import { useState } from 'react'
import { Search, ChevronLeft, SlidersHorizontal } from 'lucide-react'
import Link from 'next/link'
import { PRODUCTS } from '@/data/products'
import ProductCard from '@/components/ProductCard'

// Eng ko'p qidiriladigan tayyor so'zlar
const QUICK_FILTERS = ["Бургер", "Шаурма", "Пицца", "Кола", "Суши", "Фри"]

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('')

  // Filtrlash mantiqi: Ism yoki Kategoriya bo'yicha qidiradi
  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Tayyor textni bosganda inputga yozish funksiyasi
  const handleQuickSearch = (text: string) => {
    setSearchQuery(text)
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      
      {/* 1. STICKY HEADER & SEARCH */}
      <section className="bg-white px-4 pt-4 pb-6 sticky top-0 z-50 border-b border-slate-100 shadow-sm rounded-b-[2rem]">
        <div className="max-w-6xl mx-auto space-y-4">
          
          {/* Orqaga va Sarlavha */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="p-2 bg-slate-50 rounded-xl active:scale-90 transition-all">
                <ChevronLeft size={24} className="text-slate-700" />
              </Link>
              <h1 className="text-xl font-black text-slate-900 uppercase italic">Наше Меню</h1>
            </div>
            <button className="p-2 text-slate-400">
              <SlidersHorizontal size={20} />
            </button>
          </div>

          {/* Qidiruv Inputi */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Что вы ищете?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
          </div>

          {/* 2. QUICK FILTERS (Tayyor textlar) */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pt-2">
            {QUICK_FILTERS.map((text) => (
              <button
                key={text}
                onClick={() => handleQuickSearch(text)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
                  searchQuery.toLowerCase() === text.toLowerCase()
                  ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                  : 'bg-white border border-slate-100 text-slate-500'
                }`}
              >
                {text}
              </button>
            ))}
            {/* Tozalash tugmasi */}
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase bg-slate-900 text-white"
              >
                Сброс
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT GRID */}
      <section className="max-w-6xl mx-auto px-4 mt-6">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-4xl mb-4">
              🔎
            </div>
            <h3 className="text-lg font-black text-slate-900">Ничего не нашли</h3>
            <p className="text-slate-400 text-sm max-w-[200px] mt-2">
              Попробуйте поискать что-то другое, например "Пицца"
            </p>
          </div>
        )}
      </section>

    </main>
  )
}