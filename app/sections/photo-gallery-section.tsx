'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Camera, Heart } from 'lucide-react'
import Image from 'next/image'

const photos = [
  {
    id: 1,
    src: '/1.jpg',
    title: 'Beautiful Moment',
    description: 'A precious memory captured in time',
    color: 'from-pink-500/30 to-rose-500/30',
  },
  {
    id: 2,
    src: '/2.jpg',
    title: 'Special Memory',
    description: 'Moments that take our breath away',
    color: 'from-purple-500/30 to-indigo-500/30',
  },
  {
    id: 3,
    src: '/3.jpg',
    title: 'Cherished Time',
    description: 'Forever etched in our hearts',
    color: 'from-amber-500/30 to-orange-500/30',
  },
]

export function PhotoGallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null)
      if (e.key === 'ArrowLeft' && selectedPhoto !== null) {
        setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1)
      }
      if (e.key === 'ArrowRight' && selectedPhoto !== null) {
        setSelectedPhoto((selectedPhoto + 1) % photos.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhoto])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.8,
      rotateX: -15,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  }

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-64 h-64 border border-white/5 rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-80 h-80 border border-white/5 rounded-full"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-400/20 to-purple-400/20 mb-6"
          >
            <Camera className="w-10 h-10 text-pink-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Precious Memories
          </h2>
          <p className="text-lg text-white/60 font-serif italic">
            Capturing moments that last forever
          </p>
        </motion.div>

        {/* Photo Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              variants={itemVariants}
              className="relative group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: index === 0 ? 5 : index === 2 ? -5 : 0,
                  rotateX: -5,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer"
                style={{ perspective: "1000px" }}
                onClick={() => setSelectedPhoto(index)}
              >
                {/* Animated border gradient */}
                <motion.div
                  animate={{
                    background: [
                      'linear-gradient(0deg, rgba(255,107,157,0.3), rgba(196,69,105,0.3))',
                      'linear-gradient(180deg, rgba(255,107,157,0.3), rgba(196,69,105,0.3))',
                      'linear-gradient(360deg, rgba(255,107,157,0.3), rgba(196,69,105,0.3))',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 rounded-3xl p-[2px]"
                >
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#0f0c29] to-[#302b63]">
                    {/* Image container with Ken Burns effect */}
                    <motion.div
                      animate={hoveredIndex === index ? {
                        scale: [1, 1.1],
                      } : {
                        scale: 1,
                      }}
                      transition={{ duration: 0.6 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </motion.div>

                    {/* Overlay gradient */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`absolute inset-0 bg-gradient-to-t ${photo.color} opacity-60`}
                    />

                    {/* Content overlay */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex flex-col justify-end p-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mb-3"
                      >
                        <Heart className="w-8 h-8 text-white fill-white/50" />
                      </motion.div>
                      <h3 className="text-2xl font-display font-bold text-white mb-2">
                        {photo.title}
                      </h3>
                      <p className="text-white/80 font-serif">
                        {photo.description}
                      </p>
                    </motion.div>

                    {/* Shine effect */}
                    <motion.div
                      initial={{ x: '-100%', opacity: 0 }}
                      whileHover={{ x: '100%', opacity: 0.3 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12"
                    />
                  </div>
                </motion.div>

                {/* Floating hearts */}
                {hoveredIndex === index && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ 
                          opacity: 0, 
                          y: 0, 
                          x: 0,
                          scale: 0,
                        }}
                        animate={{ 
                          opacity: [0, 1, 0],
                          y: [-20, -80],
                          x: (i - 2) * 20,
                          scale: [0, 1, 0.5],
                        }}
                        transition={{ 
                          duration: 1.5,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                        className="absolute bottom-4 left-1/2 -translate-x-1/2"
                      >
                        <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
                      </motion.div>
                    ))}
                  </>
                )}
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-8 h-8 border-2 border-dashed border-white/20 rounded-full"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedPhoto !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              />

              {/* Close button */}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                transition={{ duration: 0.2 }}
                className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedPhoto(null)
                }}
              >
                <X className="w-6 h-6" />
              </motion.button>

              {/* Navigation */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                whileHover={{ scale: 1.1, x: -5 }}
                className="absolute left-4 md:left-8 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1)
                }}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                whileHover={{ scale: 1.1, x: 5 }}
                className="absolute right-4 md:right-8 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedPhoto((selectedPhoto + 1) % photos.length)
                }}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>

              {/* Image */}
              <motion.div
                key={selectedPhoto}
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 15 }}
                transition={{ 
                  duration: 0.5,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="relative w-full max-w-4xl aspect-[3/4] md:aspect-[4/3] max-h-[80vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={photos[selectedPhoto].src}
                    alt={photos[selectedPhoto].title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    priority
                  />
                </div>

                {/* Photo info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent"
                >
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    {photos[selectedPhoto].title}
                  </h3>
                  <p className="text-white/80 font-serif">
                    {photos[selectedPhoto].description}
                  </p>
                </motion.div>

                {/* Decorative frame */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute inset-0 border-2 border-white/20 rounded-3xl pointer-events-none"
                />
              </motion.div>

              {/* Photo counter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
              >
                {photos.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPhoto(index)
                    }}
                    whileHover={{ scale: 1.2 }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === selectedPhoto
                        ? 'w-8 bg-gradient-to-r from-pink-400 to-purple-400'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
