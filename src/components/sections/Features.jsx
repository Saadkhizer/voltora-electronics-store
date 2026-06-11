import { motion } from 'framer-motion'
import { Truck, ShieldCheck, RefreshCw, Headphones, CreditCard, Zap } from 'lucide-react'

const features = [
  {
    icon: Truck,
    title: 'Free fast shipping',
    body: 'Free 2-day delivery on every order, with same-day dispatch on items ordered before 4pm.',
  },
  {
    icon: ShieldCheck,
    title: '2-year warranty',
    body: 'Every device is covered by a full 2-year warranty, backed by the manufacturer and us.',
  },
  {
    icon: RefreshCw,
    title: '30-day easy returns',
    body: 'Changed your mind? Send it back within 30 days for a no-questions-asked full refund.',
  },
  {
    icon: Headphones,
    title: '24/7 expert support',
    body: 'Real humans who know the gear are a chat or call away, any hour of any day.',
  },
  {
    icon: CreditCard,
    title: 'Secure checkout',
    body: 'Encrypted payments and buyer protection, plus flexible pay-in-4 financing options.',
  },
  {
    icon: Zap,
    title: 'Price-match promise',
    body: 'Find it cheaper elsewhere and we will match the price — quality gear without the markup.',
  },
]

const Features = () => {
  return (
    <section id="features" className="relative scroll-mt-20 bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light mb-4">
            Why shop with Voltora
          </h2>
          <p className="text-gray-400">
            Premium electronics, backed by service that stays with you long after checkout.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
