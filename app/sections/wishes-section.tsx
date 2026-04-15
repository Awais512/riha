'use client'

import { motion } from 'framer-motion'
import { Heart, Quote } from 'lucide-react'

const wishes = [
  {
    id: 1,
    message: "On your special day, I wish you a year filled with beautiful moments, cherished memories, and all the happiness your heart can hold. You deserve every wonderful thing life has to offer.",
    theme: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-400",
  },
  {
    id: 2,
    message: "May this birthday bring you as much joy as you bring to everyone around you. Your kindness, warmth, and beautiful spirit make the world a brighter place.",
    theme: "from-purple-500/20 to-indigo-500/20",
    iconColor: "text-purple-400",
  },
  {
    id: 3,
    message: "Another year of being the incredible person you are. May your journey ahead be filled with love, success, and countless reasons to smile.",
    theme: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    id: 4,
    message: "You are a rare gem, a beautiful soul who touches hearts effortlessly. On your birthday, I celebrate you and all the wonderful things that make you uniquely amazing.",
    theme: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
  },
  {
    id: 5,
    message: "May your dreams take flight and your aspirations become reality. This year is yours to conquer, and I have no doubt you'll shine brighter than ever.",
    theme: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
  {
    id: 6,
    message: "Birthdays are nature's way of telling us to eat more cake, but for someone as sweet as you, every day should be a celebration. Wishing you endless sweetness and joy!",
    theme: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-400",
  },
]

export function WishesSection() {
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
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-500/30 mb-6"
          >
            <Heart className="w-8 h-8 text-pink-400 heartbeat" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Beautiful Wishes
          </h2>
          <p className="text-lg text-white/60 font-serif italic">
            Words from the heart for a beautiful soul
          </p>
        </motion.div>

        {/* Wishes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              <motion.div
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                }}
                transition={{ duration: 0.3 }}
                className={`relative h-full p-6 rounded-2xl glass bg-gradient-to-br ${wish.theme} border border-white/10 overflow-hidden group`}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quote icon */}
                <motion.div
                  initial={{ opacity: 0.3, rotate: -10 }}
                  whileHover={{ opacity: 0.6, rotate: 0 }}
                  className="absolute top-4 right-4"
                >
                  <Quote className={`w-8 h-8 ${wish.iconColor} opacity-40`} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${wish.theme} flex items-center justify-center mb-4`}
                  >
                    <Heart className={`w-5 h-5 ${wish.iconColor}`} />
                  </motion.div>
                  
                  <p className="text-white/90 font-serif text-lg leading-relaxed">
                    {wish.message}
                  </p>
                </div>

                {/* Decorative corner */}
                <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br ${wish.theme} blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500`} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
