'use client'

import { motion } from 'framer-motion'
import { Heart, Stars, Sparkles, Music, Cake, Gift } from 'lucide-react'

export function FinalMessageSection() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 left-10 w-64 h-64 border border-pink-500/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 right-10 w-96 h-96 border border-purple-500/10 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-pink-500/5 via-purple-500/5 to-blue-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Decorative icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center gap-6 mb-12"
        >
          {[Music, Cake, Gift, Stars].map((Icon, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              animate={{ y: [0, -10, 0] }}
              style={{ animationDelay: `${index * 0.2}s` }}
              className="floating"
            >
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                <Icon className="w-6 h-6 text-pink-400" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main message */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            animate={{ 
              textShadow: [
                '0 0 30px rgba(255,107,157,0.4)',
                '0 0 60px rgba(255,107,157,0.6)',
                '0 0 30px rgba(255,107,157,0.4)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-display font-bold mb-8"
          >
            <span className="gradient-text">Happy Birthday</span>
            <br />
            <span className="text-white">Riha</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent max-w-sm mx-auto mb-8"
          />
        </motion.div>

        {/* Message content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass rounded-3xl p-8 md:p-12 mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Heart className="w-16 h-16 text-pink-500 fill-pink-500/30" />
          </motion.div>
          
          <p className="text-xl md:text-2xl text-white/90 font-serif leading-relaxed mb-6">
            On this special day, I want you to know how incredibly grateful I am 
            to have you in my life. Your friendship is a gift I treasure every day.
          </p>
          
          <p className="text-lg md:text-xl text-white/70 font-serif leading-relaxed mb-6">
            May this year bring you endless joy, countless adventures, and all the 
            success you deserve. You are truly one of a kind, and the world is 
            brighter because you're in it.
          </p>

          <div className="flex justify-center gap-2 text-4xl my-8">
            {['🎂', '🎉', '🎈', '🎁', '✨', '🌟'].map((emoji, index) => (
              <motion.span
                key={index}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                animate={{ y: [0, -10, 0] }}
                style={{ animationDelay: `${index * 0.2}s` }}
                className="floating"
              >
                {emoji}
              </motion.span>
            ))}
          </div>

          <p className="text-xl md:text-2xl font-display italic gradient-text">
            "Here's to another year of wonderful you!"
          </p>
        </motion.div>

        {/* Final signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/50 font-serif text-lg"
          >
            Made with ❤️ for Syeda Riha Naqvi
          </motion.p>
          <p className="text-white/30 font-serif text-sm mt-2">
            May 15th
          </p>
        </motion.div>
      </div>
    </section>
  )
}
