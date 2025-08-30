'use client'

import { motion } from 'framer-motion'
import { Network, BookOpen, Zap, Users, Award, Target } from 'lucide-react'
import Image from 'next/image'

interface AboutSectionProps {}

const AboutSection: React.FC<AboutSectionProps> = () => {
  const whyAttendCards = [
    {
      icon: Network,
      title: 'Global Synergy',
      description: 'Connect with industry leaders, innovators, and visionaries from around the world. Experience the convergence of diverse perspectives that drive technological breakthroughs.',
      gradient: 'from-gold to-gold/70',
      arabicElement: 'التآزر العالمي'
    },
    {
      icon: BookOpen,
      title: 'Innovative Learning',
      description: 'Discover cutting-edge technologies, emerging trends, and revolutionary ideas that will shape the future. Engage in hands-on workshops and immersive experiences.',
      gradient: 'from-gold-700 to-gold-400/70',
      arabicElement: 'التعلم المبتكر'
    },
    {
      icon: Zap,
      title: 'Empowered Growth',
      description: 'Accelerate your professional journey through strategic networking, knowledge exchange, and collaborative opportunities that open doors to new possibilities.',
      gradient: 'from-silver to-silver/70',
      arabicElement: 'النمو المتمكن'
    }
  ]

  const stats = [
    { icon: Users, number: '500+', label: 'Global Participants' },
    { icon: Award, number: '25+', label: 'Expert Speakers' },
    { icon: Target, number: '15+', label: 'Tech Domains' },
    { icon: Network, number: '30+', label: 'Countries' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="about" className="py-20 bg-primary relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
        <div className="w-full h-full primary-gradient rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-primary-heading text-primary mb-4">
            About The Congress
          </h2>
          <div className="w-24 h-1 primary-gradient mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Main Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <p className="text-xl md:text-2xl font-body text-secondary leading-relaxed mb-8">
            The Carthaginian Congress stands as a beacon of innovation, bringing together the brightest minds 
            in technology and business. Inspired by the ancient trading hub of Carthage, we create a modern 
            marketplace of ideas where cultures converge and futures are forged.
          </p>
          <p className="text-lg font-body text-muted leading-relaxed">
            This prestigious summit bridges the wisdom of ancient civilizations with cutting-edge technology, 
            fostering collaborations that transcend borders and create lasting impact on our global society.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 card-style rounded-2xl"
              >
                <IconComponent className="mx-auto mb-4 primary-gradient-text" size={40} />
                <div className="text-3xl md:text-4xl font-primary-heading text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-body text-muted">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Why Attend Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="text-4xl font-display-accent text-primary mb-4">
            Why Attend
          </h3>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {whyAttendCards.map((card) => {
            const IconComponent = card.icon
            return (
              <motion.div
                key={card.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -10 }}
                className="card-style group relative overflow-hidden"
              >
                {/* 3D Icon */}
                <div className="relative mb-6">
                  <div className="w-full h-48 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={`/images/icons/${card.title.toLowerCase().replace(/\s+/g, '-')}.png`}
                      alt={card.title}
                      width={200}
                      height={200}
                      className="w-32 h-32 object-contain"
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  <h4 className="text-2xl font-display-accent text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                    {card.title}
                  </h4>
                  <p className="text-secondary font-body leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Hover Effect Decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-1 primary-gradient transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.div>
            )
          })}
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center card-style rounded-3xl p-12"
        >
          <div className="max-w-3xl mx-auto">
            <h4 className="text-3xl font-display-accent text-primary mb-6">
              Our Mission
            </h4>
            <p className="text-lg font-body text-secondary leading-relaxed mb-6">
              To create a transformative platform where ancient wisdom meets modern innovation, 
              fostering global collaboration and advancing humanity through technology and knowledge exchange.
            </p>
            <div className="flex justify-center space-x-4">
              <motion.a
                href="#speakers"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Meet Our Speakers
              </motion.a>
              <motion.a
                href="#schedule"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                View Schedule
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
