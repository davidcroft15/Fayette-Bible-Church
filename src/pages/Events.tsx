import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, ExternalLink } from 'lucide-react'

const Events: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  // Function to get the next Sunday's date
  const getNextSunday = () => {
    const today = new Date()
    const dayOfWeek = today.getDay() // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    // If today is Sunday (0), show next Sunday (7 days). Otherwise, calculate days until next Sunday
    const daysUntilSunday = dayOfWeek === 0 ? 7 : (7 - dayOfWeek)
    const nextSunday = new Date(today)
    nextSunday.setDate(today.getDate() + daysUntilSunday)
    return nextSunday.toISOString().split('T')[0]
  }

  // ========================================
  // CUSTOMIZABLE EVENTS SECTION
  // Update these three events as needed each week
  // ========================================
  const customizableEvents = [
    {
      id: '2',
      title: 'Wednesday Night Bible Study',
      description: 'Join us for an in-depth study of God\'s Word and fellowship with other believers.',
      date: '2025-02-12', // UPDATE THIS DATE
      time: '7:00 PM',
      location: 'Fellowship Hall',
      category: 'church',
      imageUrl: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      registrationRequired: false,
      registrationUrl: ''
    },
    {
      id: '3',
      title: 'Youth Group Meeting',
      description: 'A fun and engaging time for teenagers to connect, learn, and grow in their faith.',
      date: '2025-02-14', // UPDATE THIS DATE
      time: '6:30 PM',
      location: 'Youth Center',
      category: 'church',
      imageUrl: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      registrationRequired: false,
      registrationUrl: ''
    },
    {
      id: '4',
      title: 'Community Outreach',
      description: 'Help us serve our community through various outreach activities and volunteer opportunities.',
      date: '2025-02-15', // UPDATE THIS DATE
      time: '9:00 AM',
      location: 'Downtown Fayette',
      category: 'community',
      imageUrl: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      registrationRequired: false,
      registrationUrl: ''
    }
  ]

  // Sunday Morning Service - Automatically updates to next Sunday
  const sundayService = {
    id: '1',
    title: 'Sunday Morning Service',
    description: 'Join us for worship, prayer, and fellowship as we gather together to praise God. Service includes Sunday School at 9:30 AM and Worship at 10:30 AM.',
    date: getNextSunday(),
    time: '9:30 AM - 12:00 PM',
    location: 'Main Sanctuary',
    category: 'church',
    imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    registrationRequired: false,
    registrationUrl: ''
  }

  // Combine Sunday service with customizable events
  const events = [sundayService, ...customizableEvents]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'church':
        return 'bg-primary-100 text-primary-800'
      case 'school':
        return 'bg-accent-100 text-accent-800'
      case 'community':
        return 'bg-secondary-100 text-secondary-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
            }}
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              Events
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/90 leading-relaxed"
            >
              Join us for worship, fellowship, and community events throughout the year.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Events List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Upcoming Events</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Mark your calendar and join us for these special events
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card overflow-hidden group"
                >
                  <div className="relative">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </span>
                    </div>
                    {event.registrationRequired && (
                      <div className="absolute top-4 right-4 bg-accent-500 text-white px-2 py-1 rounded text-sm">
                        Registration Required
                      </div>
                    )}
                  </div>
                  <div className="card-body">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors duration-200">
                      {event.title}
                    </h3>
                    <p className="text-secondary-600 mb-4 line-clamp-3">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-secondary-500">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-sm text-secondary-500">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-secondary-500">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                    </div>

                    {event.registrationRequired ? (
                      <a
                        href={event.registrationUrl}
                        className="btn-primary w-full inline-flex items-center justify-center group"
                      >
                        Register Now
                        <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </a>
                    ) : (
                      <button className="btn-secondary w-full">
                        <Users className="h-4 w-4 mr-2" />
                        Join Us
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="max-w-3xl mx-auto"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Stay Connected
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              Don't miss out on our upcoming events. Follow us on social media or subscribe to our newsletter.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Get Notifications
              </a>
              <a
                href="/about"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Learn More
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Events
