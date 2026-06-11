import { CartProvider } from '@/context/CartContext'
import { AuthModalProvider } from '@/context/AuthModalContext'
import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/hero'
import Products from '@/components/sections/Products'
import Features from '@/components/sections/Features'
import Testimonials from '@/components/sections/Testimonials'
import Footer from '@/components/sections/Footer'
import AuthModal from '@/components/auth/AuthModal'

export default function App() {
  return (
    <CartProvider>
      <AuthModalProvider>
        <main className="min-h-screen bg-black text-white">
          <Navbar />
          <Hero />
          <Products />
          <Features />
          <Testimonials />
          <Footer />
        </main>
        <AuthModal />
      </AuthModalProvider>
    </CartProvider>
  )
}
