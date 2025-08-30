'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface PartnersSectionProps {}

interface Partner {
  id: number
  name: string
  type: 'Platinum' | 'Gold' | 'Silver' | 'Bronze'
  description: string
  website: string
}

const PartnersSection: React.FC<PartnersSectionProps> = () => {
  // Mock partners data - replace with real data
  const partners: Partner[] = [
    {
      id: 1,
      name: 'TechCorp Global',
      type: 'Platinum',
      description: 'Leading global technology solutions provider',
      website: '#'
    },
    {
      id: 2,
      name: 'InnovateLabs',
      type: 'Gold',
      description: 'Cutting-edge research and development',
      website: '#'
    },
    {
      id: 3,
      name: 'FutureTech',
      type: 'Gold',
      description: 'Next-generation software solutions',
      website: '#'
    },
    {
      id: 4,
      name: 'QuantumLeap',
      type: 'Silver',
      description: 'Quantum computing solutions',
      website: '#'
    },
    {
      id: 5,
      name: 'SmartSolutions',
      type: 'Silver',
      description: 'IoT and smart city technologies',
      website: '#'
    },
    {
      id: 6,
      name: 'NextGen Systems',
      type: 'Silver',
      description: 'Next generation technology systems',
      website: '#'
    },
    {
      id: 7,
      name: 'CloudTech',
      type: 'Bronze',
      description: 'Cloud infrastructure services',
      website: '#'
    },
    {
      id: 8,
      name: 'DataVision',
      type: 'Bronze',
      description: 'Big data and analytics platform',
      website: '#'
    },
    {
      id: 9,
      name: 'CyberGuard',
      type: 'Bronze',
      description: 'Cybersecurity solutions',
      website: '#'
    }
  ]

  const getPartnersByType = (type: Partner['type']) => {
    return partners.filter(partner => partner.type === type)
  }

  const getTypeStyles = (type: Partner['type']) => {
    const styles = {
      Platinum: {
        containerClass: 'partner-glow-container',
        size: 'h-32',
        padding: 'p-6'
      },
      Gold: {
        containerClass: 'partner-glow-container',
        size: 'h-28',
        padding: 'p-4'
      },
      Silver: {
        containerClass: 'partner-glow-container',
        size: 'h-24',
        padding: 'p-3'
      },
      Bronze: {
        containerClass: 'partner-glow-container',
        size: 'h-20',
        padding: 'p-3'
      }
    }
    return styles[type]
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="partners" className="py-20 bg-primary relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="w-full h-full primary-gradient"></div>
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
            Our Alliance
          </h2>
          <div className="w-24 h-1 primary-gradient mx-auto mt-6 rounded-full"></div>
          <p className="text-lg font-body text-secondary max-w-3xl mx-auto mt-6">
            We are proud to partner with industry leaders and visionary organizations 
            who share our commitment to innovation and technological advancement.
          </p>
        </motion.div>

        {/* Platinum Partners */}
        {getPartnersByType('Platinum').length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h3 className="text-3xl font-display-accent text-center text-primary mb-8">
              Platinum Partners
            </h3>
            <div className="flex justify-center">
              {getPartnersByType('Platinum').map((partner) => {
                const styles = getTypeStyles(partner.type)
                return (
                  <motion.div
                    key={partner.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`w-80 ${styles.size} ${styles.containerClass} rounded-2xl transition-all duration-300 flex items-center justify-center relative overflow-hidden group cursor-pointer`}
                    onClick={() => window.open(partner.website, '_blank')}
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`flex items-center justify-center h-full ${styles.padding} relative z-10`}>
                      <Image
                        src={`/images/partners/${partner.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                        alt={partner.name}
                        width={200}
                        height={100}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Gold Partners */}
        {getPartnersByType('Gold').length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-3xl font-display-accent text-center text-dark mb-8">
              Gold Partners
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {getPartnersByType('Gold').map((partner) => {
                const styles = getTypeStyles(partner.type)
                return (
                  <motion.div
                    key={partner.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.03, y: -3 }}
                    className={`w-full ${styles.size} ${styles.containerClass} rounded-xl transition-all duration-300 flex items-center justify-center relative overflow-hidden group cursor-pointer`}
                    onClick={() => window.open(partner.website, '_blank')}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`flex items-center justify-center h-full ${styles.padding} relative z-10`}>
                      <Image
                        src={`/images/partners/${partner.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                        alt={partner.name}
                        width={180}
                        height={90}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Silver Partners */}
        {getPartnersByType('Silver').length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-display-accent text-center text-dark mb-8">
              Silver Partners
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {getPartnersByType('Silver').map((partner) => {
                const styles = getTypeStyles(partner.type)
                return (
                  <motion.div
                    key={partner.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className={`w-full ${styles.size} ${styles.containerClass} rounded-lg transition-all duration-300 flex items-center justify-center relative overflow-hidden group cursor-pointer`}
                    onClick={() => window.open(partner.website, '_blank')}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`flex items-center justify-center h-full ${styles.padding} relative z-10`}>
                      <Image
                        src={`/images/partners/${partner.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                        alt={partner.name}
                        width={160}
                        height={80}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Bronze Partners */}
        {getPartnersByType('Bronze').length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-display-accent text-center text-dark mb-8">
              Bronze Partners
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {getPartnersByType('Bronze').map((partner) => {
                const styles = getTypeStyles(partner.type)
                return (
                  <motion.div
                    key={partner.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -1 }}
                    className={`w-full ${styles.size} ${styles.containerClass} rounded-lg transition-all duration-300 flex items-center justify-center relative overflow-hidden group cursor-pointer`}
                    onClick={() => window.open(partner.website, '_blank')}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`flex items-center justify-center h-full ${styles.padding} relative z-10`}>
                      <Image
                        src={`/images/partners/${partner.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                        alt={partner.name}
                        width={140}
                        height={70}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Partnership CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gold-600/10 via-gold-500/5 to-gold-600/10 rounded-3xl p-12 border border-gold-600/20 max-w-4xl mx-auto">
            <h4 className="text-3xl font-display-accent text-dark mb-4">
              Become Our Partner
            </h4>
            <p className="arabic-line text-lg mb-6">
              انضم إلى تحالفنا - Join Our Alliance
            </p>
            <p className="text-lg font-body text-dark/80 mb-8 max-w-2xl mx-auto">
              Partner with us to reach a global audience of technology leaders, innovators, and decision-makers. 
              Together, we can shape the future of technology and innovation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.a
                href="#partnership"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Partnership Opportunities
              </motion.a>
              <motion.a
                href="#sponsor-deck"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Download Sponsor Deck
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PartnersSection
