import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Express.kg - Быстрая доставка еды',
  description: 'Доставка еды в Бишкеке за 30 минут',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<html lang="ru">
      <body>
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}