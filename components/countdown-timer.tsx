'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isBirthday, setIsBirthday] = useState(false)

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const currentYear = now.getFullYear()
      let birthday = new Date(currentYear, 4, 15, 0, 0, 0) // May 15th

      if (now > birthday) {
        birthday = new Date(currentYear + 1, 4, 15, 0, 0, 0)
      }

      const difference = birthday.getTime() - now.getTime()

      // Check if it's currently her birthday (within 24 hours)
      const isCurrentlyBirthday = now.getMonth() === 4 && now.getDate() === 15
      setIsBirthday(isCurrentlyBirthday)

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (isBirthday) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center"
      >
        <motion.h2
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="text-5xl md:text-7xl font-display font-bold gradient-text mb-4"
        >
          It's Your Special Day! 🎉
        </motion.h2>
        <p className="text-xl md:text-2xl text-white/80 font-serif italic">
          Happy Birthday, beautiful soul ✨
        </p>
      </motion.div>
    )
  }

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <div className="text-center">
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-lg md:text-xl text-white/70 font-serif mb-8"
      >
        Counting down to May 15th ✨
      </motion.p>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass rounded-2xl px-6 py-4 md:px-8 md:py-6 min-w-[100px] md:min-w-[120px]"
            >
              <motion.div
                key={unit.value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl md:text-5xl font-display font-bold gradient-text"
              >
                {String(unit.value).padStart(2, '0')}
              </motion.div>
              <div className="text-xs md:text-sm text-white/60 font-serif uppercase tracking-widest mt-2">
                {unit.label}
              </div>
            </motion.div>
            {/* Decorative elements */}
            <motion.div
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 blur-sm"
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
