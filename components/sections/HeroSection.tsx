'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'

interface HeroSectionProps {}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const HeroSection: React.FC<HeroSectionProps> = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  // Countdown timer - Set your congress date here
  const congressDate = new Date('2025-09-27T09:00:00').getTime()

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = congressDate - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [congressDate])

  const eventDetails = [
    {
      icon: Calendar,
      label: 'Date',
      value: 'September 27-28, 2025'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Sousse, Tunisia'
    },
    {
      icon: Users,
      label: 'Expected',
      value: '150+ Attendees'
    }
  ]

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      
      {/* Simplified Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `var(--texture-pattern)`,
            backgroundSize: 'var(--texture-size)'
          }}
        />
      </div>

      {/* Main Content - Simplified and Organized with navbar spacing */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-24">
        
        {/* Congress Title with Single Carthaginian Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 mt-8"
        >
          <h1 className="text-5xl md:text-7xl font-primary-heading mb-4" style={{ color: 'var(--text-primary)' }}>
            tunisian engineering congress week
          </h1>
          <p className="arabic-quote">
            حيـث  تلتــقي  حكـمة  الأجـداد  بــرؤى  المـسـتـقبل
          </p>
          <p className="text-lg md:text-xl font-body max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Ignite the core, Restore the light!
          </p>
        </motion.div>

        {/* Event Details - Cleaner Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {eventDetails.map((detail) => {
            const IconComponent = detail.icon
            return (
              <motion.div
                key={detail.label}
                whileHover={{ scale: 1.05 }}
                className="event-detail-card flex items-center space-x-3 backdrop-blur-sm rounded-xl px-6 py-3 shadow-md"
              >
                <div 
                  className="p-2 rounded-lg"
                  style={{ background: 'var(--gradient-accent)' }}
                >
                  <IconComponent className="text-white" size={20} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-rocklogo" style={{ color: 'var(--text-muted)' }}>{detail.label}</div>
                  <div className="text-base font-display-accent" style={{ color: 'var(--text-primary)' }}>{detail.value}</div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Simplified Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-xl font-display-accent mb-6" style={{ color: 'var(--text-primary)' }}>Countdown to Innovation</h3>
          <div className="flex justify-center space-x-4">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((time) => (
              <motion.div
                key={time.label}
                whileHover={{ scale: 1.05 }}
                className="countdown-timer text-white rounded-xl p-4 shadow-xl min-w-[70px]"
              >
                <div className="text-2xl md:text-3xl font-primary-heading font-bold">
                  {time.value.toString().padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm font-body opacity-90">
                  {time.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <motion.a
            href="#register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-3"
          >
            Register Now
          </motion.a>
          
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary text-lg px-8 py-3"
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
