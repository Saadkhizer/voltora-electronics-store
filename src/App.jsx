import { HeroSection } from '@/components/ui/hero-odyssey'
import Features from '@/components/sections/Features'
import Testimonials from '@/components/sections/Testimonials'
import Footer from '@/components/sections/Footer'

export default function App() {
  return (
    <main className="min-h-screen bg-black text-white">
      <HeroSection />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  )
}
