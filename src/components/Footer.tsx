import React from 'react'
import { Link } from 'react-router-dom'
import { Church, MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Twitter } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const appVersion = (import.meta as any).env?.VITE_APP_VERSION || '1.0.0'

  const contactInfo = {
    address: "355 McDonough Rd., Fayetteville, GA 30214",
    phone: "(770) 461-0137",
    email: "info@fayettebiblechurch.org",
    hours: {
      sunday: "9:00 AM - 12:00 PM",
      monday: "9:00 AM - 5:00 PM",
      tuesday: "9:00 AM - 5:00 PM",
      wednesday: "9:00 AM - 5:00 PM",
      thursday: "9:00 AM - 5:00 PM",
      friday: "9:00 AM - 5:00 PM",
      saturday: "Closed"
    }
  }

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/fayettebible' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/fayettebiblechurch' },
    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@FayetteBibleChurch' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/fayettebiblechurch' }
  ]

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Sermons', href: '/sermons' },
    { label: 'Events', href: '/events' },
    { label: 'School', href: '/school' },
    { label: 'Contact', href: '/contact' }
  ]

  const ministries = [
    { label: 'Children\'s Ministry', href: '/children' },
    { label: 'Youth Ministry', href: '/youth' },
    { label: 'Adult Ministry', href: '/adults' },
    { label: 'Senior Ministry', href: '/seniors' },
    { label: 'Missions', href: '/missions' }
  ]

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Church className="h-8 w-8 text-primary-400" />
              <div>
                <h3 className="text-xl font-bold">Fayette Bible Church</h3>
                <p className="text-sm text-secondary-400">Faith • Hope • Love</p>
              </div>
            </div>
            <p className="text-secondary-300 leading-relaxed">
              A welcoming community of believers dedicated to growing in faith, 
              serving others, and sharing the love of Christ with the world.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Ministries</h4>
            <ul className="space-y-3">
              {ministries.map((ministry) => (
                <li key={ministry.label}>
                  <Link
                    to={ministry.href}
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {ministry.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <p className="text-secondary-300">{contactInfo.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                >
                  {contactInfo.email}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div className="text-secondary-300">
                  <p className="font-medium">Sunday Service</p>
                  <p className="text-sm">{contactInfo.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-secondary-400 text-sm">
              © {currentYear} Fayette Bible Church. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-secondary-400">
              <Link
                to="/privacy"
                className="hover:text-primary-400 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="hover:text-primary-400 transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <span className="text-xs">
                v{appVersion}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
