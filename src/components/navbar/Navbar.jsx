import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Search, ShoppingCart, Trash2 } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useAuthModal } from '@/context/AuthModalContext'

// Section anchors — clicking a link smooth-scrolls to the matching section.
// (Smooth scrolling is enabled globally via `scroll-behavior: smooth` in index.css.)
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#products' },
  { label: 'Why Voltora', href: '#features' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

// Navbar — full-width bar that sticks to the top of the page across all
// sections. Lives at the page level (App) rather than inside the hero so it
// stays pinned while scrolling.
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { list, count, total, removeFromCart } = useCart()
  const { open: openAuth } = useAuthModal()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-3xl"
    >
      <nav className="max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex justify-between items-center gap-4">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2 text-xl font-bold shrink-0">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
            <Zap className="h-4 w-4 text-white" />
          </span>
          <span>Voltora</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-gray-300 hover:text-white rounded-full hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label="Search"
            className="hidden sm:inline-flex p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Cart with live badge + dropdown */}
          <div className="relative">
            <button
              aria-label="Cart"
              onClick={() => setCartOpen((o) => !o)}
              className="relative p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1 text-[11px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>

            <AnimatePresence>
              {cartOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-zinc-950/95 backdrop-blur-xl p-4 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium">Your cart</span>
                    <span className="text-xs text-gray-400">
                      {count} item{count === 1 ? '' : 's'}
                    </span>
                  </div>

                  {list.length === 0 ? (
                    <p className="py-6 text-center text-sm text-gray-400">Your cart is empty.</p>
                  ) : (
                    <>
                      <ul className="max-h-64 space-y-3 overflow-y-auto">
                        {list.map(({ product, qty }) => (
                          <li key={product.id} className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-lg">
                              {product.emoji}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm">{product.name}</div>
                              <div className="text-xs text-gray-400">
                                {qty} × ${product.price.toLocaleString()}
                              </div>
                            </div>
                            <button
                              aria-label={`Remove ${product.name}`}
                              onClick={() => removeFromCart(product.id)}
                              className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="text-sm text-gray-400">Total</span>
                        <span className="text-sm font-semibold">${total.toLocaleString()}</span>
                      </div>
                      <button className="mt-3 w-full rounded-full bg-white py-2 text-sm font-medium text-black hover:bg-gray-200 transition-colors">
                        Checkout
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => openAuth('signin')}
            className="hidden sm:inline-block px-4 py-2 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Sign in
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-300 hover:text-white focus:outline-none"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-[9999] bg-black/95 backdrop-blur-lg"
          >
            <button
              className="absolute top-6 right-6 p-2"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="flex h-full flex-col items-center justify-center space-y-6 text-lg">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-6 py-2 text-gray-200 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                className="mt-2 px-8 py-3 bg-white text-black rounded-full font-medium"
                onClick={() => {
                  setMobileMenuOpen(false)
                  openAuth('signin')
                }}
              >
                Sign in
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
