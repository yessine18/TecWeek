'use client'

import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Calendar,
  Users,
  Award
} from 'lucide-react'

interface FooterProps {}

const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear()

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'info@carthaginancongress.org',
      href: 'mailto:info@carthaginancongress.org'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+216 XX XXX XXX',
      href: 'tel:+216XXXXXXX'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Sousse, Tunisia',
      href: '#'
    }
  ]

  const quickLinks = [
    { name: 'About Congress', href: '#about' },
    { name: 'Speakers', href: '#speakers' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Partners', href: '#partners' },
    { name: 'Registration', href: '#register' },
    { name: 'Contact', href: '#contact' }
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-500' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' }
  ]

  const stats = [
    { icon: Users, value: '150+', label: 'Attendees' },
    { icon: Award, value: '10+', label: 'Speakers' },
    { icon: Calendar, value: '2', label: 'Days' }
  ]

  return (
    <footer className="bg-primary text-primary relative overflow-hidden">
      {/* Coastal Chart Background Image - Very Low Opacity */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="/elements/coastal_chart.png"
          alt="Coastal Chart Background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-3">
        <div className="w-full h-full primary-gradient"></div>
      </div>

      {/* Decorative Element */}
      <div className="absolute top-10 right-10 opacity-20">
        <div className="w-32 h-32 primary-gradient rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                
                <div>
                  <h3 className="text-2xl font-primary-heading text-primary">tunisian engineering congress week</h3>
                </div>
              </div>
              
              <p className="text-secondary font-body leading-relaxed mb-6 max-w-md">
                Where ancient wisdom meets futuristic vision. Join us for the most prestigious 
                technology and innovation congress that bridges civilizations and shapes tomorrow.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                {stats.map((stat) => {
                  const IconComponent = stat.icon
                  return (
                    <motion.div
                      key={stat.label}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 card-style rounded-lg px-4 py-2"
                    >
                      <IconComponent className="primary-gradient-text" size={20} />
                      <div>
                        <div className="text-xl font-bold font-display-accent text-primary">{stat.value}</div>
                        <div className="text-xs text-muted font-body">{stat.label}</div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-display-accent text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-secondary hover:text-accent transition-colors duration-300 font-body"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-display-accent text-primary mb-6">Contact</h4>
            <ul className="space-y-4">
              {contactInfo.map((contact) => {
                const IconComponent = contact.icon
                return (
                  <li key={contact.label}>
                    <motion.a
                      href={contact.href}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center space-x-3 text-secondary hover:text-accent transition-colors duration-300"
                    >
                      <IconComponent size={18} />
                      <span className="font-body">{contact.value}</span>
                    </motion.a>
                  </li>
                )
              })}
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h5 className="text-lg font-display-accent text-primary mb-4">Follow Us</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 card-style rounded-lg flex items-center justify-center text-primary ${social.color} transition-colors duration-300`}
                      aria-label={social.name}
                    >
                      <IconComponent size={20} />
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-secondary/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted font-body text-sm">
              © {currentYear} Carthaginian Congress. All rights reserved.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <motion.a
                href="#privacy"
                whileHover={{ color: 'var(--text-accent)' }}
                className="text-muted hover:text-accent transition-colors duration-300 font-body"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#terms"
                whileHover={{ color: 'var(--text-accent)' }}
                className="text-muted hover:text-accent transition-colors duration-300 font-body"
              >
                Terms of Service
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
