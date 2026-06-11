import { Globe, Mail, MessageCircle } from 'lucide-react'

const columns = [
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  { title: 'Resources', links: ['Docs', 'API', 'Status', 'Community'] },
]

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-black px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <path d="M20 5L5 20L20 35L35 20L20 5Z" stroke="white" strokeWidth="2" />
            </svg>
            <span>Lumina</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray-400">
            Product analytics that turn raw events into decisions your whole team can act on.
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
        © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
