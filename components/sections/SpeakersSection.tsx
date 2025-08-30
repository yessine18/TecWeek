'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Linkedin, Twitter, Globe } from 'lucide-react'
import Image from 'next/image'

interface SpeakersSectionProps {}

interface Speaker {
  id: number
  name: string
  position: string
  company: string
  bio: string
  expertise: string[]
  social: {
    linkedin?: string
    twitter?: string
    website?: string
  }
  arabicTitle: string
}

const SpeakersSection: React.FC<SpeakersSectionProps> = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Speakers data matching available photos
  const speakers: Speaker[] = [
    {
      id: 1,
      name: 'Ahmad Ben Ali',
      position: 'AI Research Director',
      company: 'Tech Innovations Lab',
      bio: 'Leading expert in artificial intelligence and machine learning with over 15 years of experience in developing cutting-edge AI solutions.',
      expertise: ['Artificial Intelligence', 'Machine Learning', 'Neural Networks'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#'
      },
      arabicTitle: 'مدير أبحاث الذكاء الاصطناعي'
    },
    {
      id: 2,
      name: 'Amina Hassan',
      position: 'Blockchain Architect',
      company: 'CryptoVision',
      bio: 'Pioneering blockchain technology and cryptocurrency systems, focusing on sustainable and scalable distributed ledger solutions.',
      expertise: ['Blockchain', 'Cryptocurrency', 'Smart Contracts'],
      social: {
        linkedin: '#',
        twitter: '#'
      },
      arabicTitle: 'مهندسة البلوك تشين'
    },
    {
      id: 3,
      name: 'Leila Nasri',
      position: 'Quantum Computing Specialist',
      company: 'Quantum Dynamics',
      bio: 'Advancing quantum computing research and applications, working on the next generation of computational paradigms.',
      expertise: ['Quantum Computing', 'Quantum Physics', 'Advanced Algorithms'],
      social: {
        linkedin: '#',
        website: '#'
      },
      arabicTitle: 'أخصائية الحوسبة الكمية'
    },
    {
      id: 4,
      name: 'Mohamed Zaidi',
      position: 'IoT Innovation Lead',
      company: 'ConnectedWorld',
      bio: 'Driving the Internet of Things revolution with smart city solutions and connected device ecosystems.',
      expertise: ['IoT', 'Smart Cities', 'Edge Computing'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#'
      },
      arabicTitle: 'قائد ابتكار إنترنت الأشياء'
    },
    {
      id: 5,
      name: 'Omar Khelifi',
      position: 'Cybersecurity Expert',
      company: 'SecureNet Solutions',
      bio: 'Protecting digital infrastructures and developing advanced security protocols for the modern digital landscape.',
      expertise: ['Cybersecurity', 'Network Security', 'Digital Privacy'],
      social: {
        linkedin: '#',
        twitter: '#'
      },
      arabicTitle: 'خبير الأمن السيبراني'
    },
    {
      id: 6,
      name: 'Sarah Al Mahmoud',
      position: 'Data Science Director',
      company: 'Analytics Pro',
      bio: 'Transforming data into actionable insights and driving innovation through advanced analytics and machine learning solutions.',
      expertise: ['Data Science', 'Machine Learning', 'Analytics'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#'
      },
      arabicTitle: 'مديرة علوم البيانات'
    }
  ]

  const speakersPerSlide = 6 // Show 6 speakers per slide
  const totalSlides = Math.ceil(speakers.length / speakersPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const getCurrentSpeakers = () => {
    const startIndex = currentSlide * speakersPerSlide
    return speakers.slice(startIndex, startIndex + speakersPerSlide)
  }

  return (
    <section id="speakers" className="py-40 bg-primary relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 opacity-10 animate-float">
        <div className="primary-gradient rounded-full blur-3xl w-full h-full" />
      </div>

      <div className="container mx-auto px-8 relative z-10 max-w-full">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-7xl md:text-8xl font-primary-heading text-primary mb-8">
            Meet The Organizing Committee
          </h2>
          <div className="w-40 h-2 primary-gradient mx-auto mt-10 rounded-full"></div>
          <p className="text-2xl font-body text-secondary max-w-4xl mx-auto mt-10 leading-relaxed">
            Meet the visionary leaders and innovators who are shaping the future of technology and driving the congress forward.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 z-20">
            <motion.button
              onClick={prevSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-white text-primary border-2 border-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:bg-primary hover:text-white transition-all duration-300"
            >
              <ChevronLeft size={28} />
            </motion.button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 z-20">
            <motion.button
              onClick={nextSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-white text-primary border-2 border-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:bg-primary hover:text-white transition-all duration-300"
            >
              <ChevronRight size={28} />
            </motion.button>
          </div>

          {/* Speakers Cards */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8 py-12"
              >
                {getCurrentSpeakers().map((speaker) => (
                  <motion.div
                    key={speaker.id}
                    whileHover={{ scale: 1.02, y: -3 }}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-2xl group relative overflow-hidden border border-gray-100 transition-all duration-300 max-w-xs mx-auto"
                  >
                    {/* Speaker Photo - Smaller and Compact */}
                    <div className="relative">
                      <div className="w-full aspect-[3/3.2] overflow-hidden rounded-t-2xl">
                        <Image
                          src={`/images/speakers/${speaker.name.toLowerCase().replace(/\s/g, '-')}.png`}
                          alt={speaker.name}
                          width={240}
                          height={260}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Speaker Info - Minimal Layout */}
                    <div className="p-3 space-y-1.5 text-center">
                      {/* Name - Burgundy Red */}
                      <h3 className="text-base font-bold text-red-800 group-hover:text-red-700 transition-colors duration-300">
                        {speaker.name}
                      </h3>
                      
                      {/* Position and Company - Compact */}
                      <div className="space-y-0.5">
                        <p className="text-gray-600 text-xs font-medium">
                          {speaker.position}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {speaker.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-2 mt-12">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-gradient-to-r from-gold-700 to-gold-400 scale-125'
                    : 'bg-dark/20 hover:bg-dark/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-gold-600/10 via-gold-500/5 to-gold-600/10 rounded-3xl p-8 border border-gold-600/20">
            <h4 className="text-3xl font-display-accent text-dark mb-4">
              Want to be a Speaker
            </h4>
            <p className="arabic-line text-lg mb-4">
              Join the Speakers
            </p>
            <p className="text-lg font-body text-dark/80 mb-6 max-w-2xl mx-auto">
              Share your expertise and inspire the next generation of innovators. Apply to become a speaker at our prestigious congress.
            </p>
            <motion.a
              href="#speaker-application"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Apply as Speaker
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SpeakersSection
