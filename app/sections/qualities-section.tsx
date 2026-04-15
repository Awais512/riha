'use client'

import { motion } from 'framer-motion'
import { Sparkles, Star, Heart, Gift, Crown, Gem } from 'lucide-react'

const qualities = [
  {
    icon: Sparkles,
    title: "Radiant",
    description: "Your presence lights up every room you enter",
    color: "from-yellow-400/20 to-amber-400/20",
    iconColor: "text-yellow-400",
  },
  {
    icon: Heart,
    title: "Compassionate",
    description: "Your kindness touches hearts and changes lives",
    color: "from-pink-400/20 to-rose-400/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Star,
    title: "Inspiring",
    description: "You inspire others to be their best selves",
    color: "from-purple-400/20 to-indigo-400/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Crown,
    title: "Graceful",
    description: "You carry yourself with elegance and poise",
    color: "from-amber-400/20 to-yellow-400/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Gem,
    title: "Authentic",
    description: "Your genuine nature makes you truly special",
    color: "from-cyan-400/20 to-blue-400/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Gift,
    title: "Generous",
    description: "You give love and joy unconditionally",
    color: "from-emerald-400/20 to-teal-400/20",
    iconColor: "text-emerald-400",
  },
]

export function QualitiesSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-amber-400/20 to-yellow-400/20 mb-6"
          >
            <Crown className="w-10 h-10 text-amber-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            What Makes You Special
          </h2>
          <p className="text-lg text-white/60 font-serif italic">
            A celebration of your beautiful qualities
          </p>
        </motion.div>

        {/* Qualities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {qualities.map((quality, index) => {
            const Icon = quality.icon
            return (
              <motion.div
                key={quality.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.23, 1, 0.32, 1]
                }}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative group h-full"
                >
                  <div className={`relative p-8 rounded-3xl glass bg-gradient-to-br ${quality.color} border border-white/10 h-full overflow-hidden`}>
                    {/* Animated background glow */}
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className={`absolute inset-0 bg-gradient-to-br ${quality.color} opacity-30`}
                    />
                    
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${quality.color} flex items-center justify-center mb-6`}
                    >
                      <Icon className={`w-8 h-8 ${quality.iconColor}`} />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-2xl font-display font-bold text-white mb-3">
                        {quality.title}
                      </h3>
                      <p className="text-white/70 font-serif text-lg">
                        {quality.description}
                      </p>
                    </div>

                    {/* Floating particles */}
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      className={`absolute top-4 right-4 w-3 h-3 rounded-full ${quality.iconColor.replace('text-', 'bg-')}`}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
