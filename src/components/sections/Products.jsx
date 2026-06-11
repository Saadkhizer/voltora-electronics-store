import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Plus, Check } from 'lucide-react'
import { products } from '@/data/products'
import { useCart } from '@/context/CartContext'

// Unique category list, with an "All" filter prepended.
const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]"
    >
      <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 text-6xl">
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <span className="transition-transform duration-300 group-hover:scale-110">
            {product.emoji}
          </span>
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-indigo-500 px-2.5 py-1 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}
      </div>

      <span className="text-xs text-indigo-300">{product.category}</span>
      <h3 className="mt-1 text-base font-medium">{product.name}</h3>

      <div className="mt-2 flex items-center gap-1 text-sm text-yellow-400">
        <Star className="h-4 w-4 fill-current" />
        <span className="text-gray-300">{product.rating.toFixed(1)}</span>
      </div>

      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">${product.price.toLocaleString()}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>
        <button
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
            added
              ? 'bg-green-500 text-white'
              : 'bg-white text-black hover:bg-gray-200'
          }`}
        >
          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {added ? 'Added' : 'Add'}
        </button>
      </div>
    </motion.div>
  )
}

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const visible = useMemo(
    () =>
      activeCategory === 'All'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  return (
    <section id="products" className="relative scroll-mt-20 bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-light mb-4">Shop the latest tech</h2>
          <p className="text-gray-400">
            Hand-picked electronics with free shipping and a 2-year warranty on every order.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                activeCategory === cat
                  ? 'bg-white text-black'
                  : 'border border-white/10 text-gray-300 hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
