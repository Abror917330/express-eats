'use client'
import { MapPin, Clock, Phone, ShieldCheck, Heart, Award, ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 pb-20">

            {/* 1. HEADER */}
            <section className="bg-white px-4 py-6 sticky top-0 z-30 border-b border-slate-100 shadow-sm">
                <div className="max-w-6xl mx-auto flex items-center gap-4">
                    <Link href="/" className="p-2 bg-slate-100 rounded-xl active:scale-90 transition-all">
                        <ChevronLeft size={24} className="text-slate-700" />
                    </Link>
                    <h1 className="text-xl font-black text-slate-900 uppercase italic">О нас</h1>
                </div>
            </section>

            {/* 2. STORY SECTION */}
            <section className="px-4 pt-8 max-w-6xl mx-auto">
                <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100 overflow-hidden relative">
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase mb-6">
                            <Heart size={14} fill="currentColor" /> Наша история
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 leading-tight mb-4">
                            Express.kg — это больше, <br /> чем просто доставка
                        </h2>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                            Мы начали в 2024 году с одной маленькой кухни и большой мечты: готовить честную и вкусную еду.
                            Для нас важно всё — от свежести томатов до скорости курьера. Мы не просто доставляем еду,
                            мы доставляем хорошее настроение в каждый дом.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-4 rounded-2xl">
                                <p className="text-2xl font-black text-red-600">5000+</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Заказов в месяц</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-2xl">
                                <p className="text-2xl font-black text-red-600">15 мин</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Средняя готовка</p>
                            </div>
                        </div>
                    </div>
                    {/* Orqa fondagi bezak */}
                    <div className="absolute -right-10 -top-10 text-[200px] opacity-[0.03] rotate-12 pointer-events-none">
                        🍕
                    </div>
                </div>
            </section>

            {/* 3. LOCATIONS & MAP (Manzil va Karta) */}
            <section className="px-4 pt-10 max-w-6xl mx-auto">
                <div className="mb-6">
                    <h2 className="text-2xl font-black text-slate-900">Наш адрес</h2>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Ждем вас в гости</p>
                </div>

                <div className="bg-white rounded-[3rem] p-4 shadow-sm border border-slate-100">
                    {/* MAP PLACEHOLDER (Karta joyi) */}
                    <div className="w-full h-64 bg-slate-100 rounded-[2.5rem] mb-6 overflow-hidden relative border border-slate-200">
                        {/* Real karta qo'shish uchun: <iframe src="..." /> */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 animate-bounce">
                                <MapPin size={32} />
                            </div>
                            <p className="font-black text-slate-800 uppercase italic">г. Бишкек, ул. Примерная 123</p>
                            <p className="text-xs text-slate-400 mt-1 font-bold">Ориентир: ТЦ "Азия Молл"</p>
                        </div>
                    </div>

                    {/* Contact Details */}
                    <div className="px-4 pb-4 space-y-4">
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                            <Clock className="text-red-500" size={24} />
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Режим работы</p>
                                <p className="font-bold text-slate-800">Ежедневно: 10:00 — 23:00</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                            <Phone className="text-red-500" size={24} />
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Телефон для справок</p>
                                <p className="font-bold text-slate-800">+996 (555) 123 456</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. VALUES (Bizning qadriyatlar) */}
            <section className="px-4 py-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] flex items-start gap-5">
                    <ShieldCheck className="text-green-400 shrink-0" size={32} />
                    <div>
                        <h4 className="font-black uppercase italic mb-1 text-sm">Гарантия свежести</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">Никаких заготовок на неделю. Только свежие продукты каждое утро.</p>
                    </div>
                </div>
                <div className="bg-red-600 text-white p-8 rounded-[2.5rem] flex items-start gap-5">
                    <Award className="text-yellow-400 shrink-0" size={32} />
                    <div>
                        <h4 className="font-black uppercase italic mb-1 text-sm">Лучшие повара</h4>
                        <p className="text-red-100 text-xs leading-relaxed">Наши мастера знают секрет идеального теста и сочного мяса.</p>
                    </div>
                </div>
            </section>

        </main>
    )
}