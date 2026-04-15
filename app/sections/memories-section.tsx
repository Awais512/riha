'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const memories = [
  {
    id: 1,
    title: "The Day We Met",
    description: "Every friendship has a beginning, and ours started with a beautiful connection that has only grown stronger with time.",
    emoji: "✨",
    color: "from-pink-500/30 to-rose-500/30",
  },
  {
    id: 2,
    title: "Shared Laughter",
    description: "The moments we've laughed until our stomachs hurt are treasures I'll always keep close to my heart.",
    emoji: "😄",
    color: "from-amber-500/30 to-orange-500/30",
  },
  {
    id: 3,
    title: "Late Night Talks",
    description: "Our deep conversations under the stars have created a bond that distance and time can never break.",
    emoji: "🌙",
    color: "from-purple-500/30 to-indigo-500/30",
  },
  {
    id: 4,
    title: "Supporting Each Other",
    description: "Through ups and downs, we've been there for each other, proving that true friendship knows no bounds.",
    emoji: "🤝",
    color: "from-blue-500/30 to-cyan-500/30",
  },
  {
    id: 5,
    title: "Dreams & Aspirations",
    description: "Watching you chase your dreams with such passion and determination inspires me every single day.",
    emoji: "🌟",
    color: "from-emerald-500/30 to-teal-500/30",
  },
]

export function MemoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % memories.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % memories.length
      }
      return prev === 0 ? memories.length - 1 : prev - 1
    })
  }

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Cherished Memories
          </h2>
          <p className="text-lg text-white/60 font-serif italic">
            Moments that make our friendship special
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative h-[400px] md:h-[350px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className={`w-full max-w-2xl p-8 md:p-12 rounded-3xl glass bg-gradient-to-br ${memories[currentIndex].color} border border-white/20`}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-6xl mb-6"
                >
                  {memories[currentIndex].emoji}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl font-display font-bold text-white mb-4"
                >
                  {memories[currentIndex].title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-white/80 font-serif"
                >
                  {memories[currentIndex].description}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {memories.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1)
                setCurrentIndex(index)
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 bg-gradient-to-r from-pink-400 to-purple-400' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
