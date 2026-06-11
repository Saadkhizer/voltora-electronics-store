import { Globe, Mail, MessageCircle, Zap } from 'lucide-react'

const columns = [
  { title: 'Shop', links: ['Phones', 'Laptops', 'Audio', 'Wearables', 'Deals'] },
  { title: 'Support', links: ['Track order', 'Shipping', 'Returns', 'Warranty'] },
  { title: 'Company', links: ['About', 'Careers', 'Stores', 'Contact'] },
]

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 border-t border-white/10 bg-black px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
              <Zap className="h-4 w-4 text-white" />
            </span>
            <span>Voltora</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray-400">
            Premium electronics with free shipping, a 2-year warranty, and 30-day easy
            returns on every order.
          </p>
          <div className="mt-6 flex gap-4 text-gray-400">
            <a href="#" aria-label="Website" className="hover:text-white transition-colors">
              <Globe className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Email" className="hover:text-white transition-colors">
              <Mail className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Community" className="hover:text-white transition-colors">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-medium text-white mb-4">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Voltora, Inc. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
