export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white p-10 mt-10 rounded-t-[3rem]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <h2 className="text-2xl font-black italic mb-4">EXPRESS.kg</h2>
                    <p className="text-slate-400 text-sm">
                        Самая быстрая доставка еды в Бишкеке. <br /> Работаем для вас 24/7.
                    </p>
                </div>
                <div>
                    <h3 className="font-bold mb-4">Контакты</h3>
                    <p className="text-slate-400">+996 555 123 456</p>
                    <p className="text-slate-400">г. Бишкек, ул. Манаса 10</p>
                </div>
                <div>
                    <h3 className="font-bold mb-4">Мы в соцсетях</h3>
                    <p className="text-slate-400">Instagram / Telegram / WhatsApp</p>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500 text-xs">
                © 2026 Express Delivery. Все права защищены.
            </div>
        </footer>
    )
}