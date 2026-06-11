import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const AVATAR = '?auto=format&fit=crop&w=128&h=128&q=80'

const testimonials = [
  {
    quote:
      'Ordered the Nimbus Pro 14 on a Tuesday and it landed Thursday, perfectly packed. Fastest laptop I have owned and the price beat everyone else.',
    name: 'Sara Chen',
    role: 'Verified buyer · Laptops',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330' + AVATAR,
  },
  {
    quote:
      'The Echo Buds 2 sound incredible and a stem stopped charging after a month — support shipped a replacement overnight, no hassle at all.',
    name: 'Marcus Reid',
    role: 'Verified buyer · Audio',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e' + AVATAR,
  },
  {
    quote:
      'I have bought a phone, a watch and a 4K cam from Voltora now. The 2-year warranty and easy returns are why I keep coming back.',
    name: 'Aisha Khan',
    role: 'Verified buyer · Wearables',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80' + AVATAR,
  },
]

const Testimonials = () => {
  return (
    <section id="reviews" className="relative scroll-mt-20 bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light mb-4">
            Loved by thousands of customers
          </h2>
          <p className="text-gray-400">
            Over 50,000 orders shipped and a 4.8★ average rating across the store.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <div className="mb-4 flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="flex-1 text-gray-200 leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
