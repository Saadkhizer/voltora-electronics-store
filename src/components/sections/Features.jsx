import { motion } from 'framer-motion'
import { Activity, ShieldCheck, Zap, BarChart3, GitBranch, Bell } from 'lucide-react'

const features = [
  {
    icon: Activity,
    title: 'Real-time dashboards',
    body: 'Watch your metrics update the instant events happen — no refresh, no waiting.',
  },
  {
    icon: BarChart3,
    title: 'No-code queries',
    body: 'Build complex segments and funnels with a point-and-click builder anyone can use.',
  },
  {
    icon: Zap,
    title: 'Sub-second speed',
    body: 'A columnar engine returns answers across billions of rows in under a second.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by design',
    body: 'SOC 2 Type II, SSO, and row-level access controls keep your data locked down.',
  },
  {
    icon: GitBranch,
    title: 'Plug-and-play SDKs',
    body: 'Drop in our SDKs for web, mobile, and backend and start streaming events in minutes.',
  },
  {
    icon: Bell,
    title: 'Smart alerts',
    body: 'Anomaly detection flags the spikes and dips that matter before they cost you.',
  },
]

const Features = () => {
  return (
    <section id="features" className="relative bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light mb-4">
            Everything you need to understand your product
          </h2>
          <p className="text-gray-400">
            One platform to collect, explore, and act on every event your users generate.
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
