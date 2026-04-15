'use client'

import { motion } from 'framer-motion'
import { HeroSection } from './sections/hero-section'
import { WishesSection } from './sections/wishes-section'
import { QualitiesSection } from './sections/qualities-section'
import { MemoriesSection } from './sections/memories-section'
import { PhotoGallerySection } from './sections/photo-gallery-section'
import { FinalMessageSection } from './sections/final-message-section'
import { FloatingParticles } from '../components/floating-particles'

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] -z-20" />
      
      {/* Animated background patterns */}
      <div className="fixed inset-0 -z-10">
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Floating orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 80, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Floating particles throughout */}
      <FloatingParticles />

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        <WishesSection />
        <QualitiesSection />
        <MemoriesSection />
        <PhotoGallerySection />
        <FinalMessageSection />
      </div>

      {/* Decorative footer line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="h-px bg-gradient-to-r from-transparent via-pink-400/50 to-transparent mx-4 mb-8"
      />
    </main>
  )
}
