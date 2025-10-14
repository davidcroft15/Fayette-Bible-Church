import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Church, Clock, BookOpen, Users, ArrowLeft, MapPin, Phone, Mail } from 'lucide-react'
import { supabase } from '../lib/supabase'

const ChurchMinistry: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [sundaySchedule, setSundaySchedule] = useState<any[]>([])

  useEffect(() => {
    fetchSchedule()
  }, [])

  const fetchSchedule = async () => {
    try {
      const { data, error } = await supabase
        .from('church_schedule')
        .select('*')
        .eq('is_active', true)
        .order('order_index')

      if (error) throw error
      
      if (data && data.length > 0) {
        setSundaySchedule(data)
      } else {
        // Fallback data
        setSundaySchedule([
          {
            time: '9:45 AM - 10:30 AM',
            title: 'Sunday School',
            description: 'Join us for an in-depth study of God\'s Word before our main service. This is a time for deeper learning and discussion.',
            current_topic: 'Currently studying: The Book of Revelation',
            location: 'Main Sanctuary',
            leader: 'Pastor Steven Brondyke'
          },
          {
            time: '10:45 AM - 12:00 PM',
            title: 'Sunday Worship Service',
            description: 'Our main worship service featuring inspiring music, prayer, and a message from God\'s Word.',
            current_topic: 'Current Series: YHWH - The Name of God',
            location: 'Main Sanctuary',
            leader: 'Pastor Steven Brondyke'
          }
        ])
      }
    } catch (error) {
      console.error('Error fetching schedule:', error)
      // Use fallback data on error
      setSundaySchedule([
        {
          time: '9:45 AM - 10:30 AM',
          title: 'Sunday School',
          description: 'Join us for an in-depth study of God\'s Word before our main service.',
          current_topic: 'Currently studying: The Book of Revelation',
          location: 'Main Sanctuary',
          leader: 'Pastor Steven Brondyke'
        },
        {
          time: '10:45 AM - 12:00 PM',
          title: 'Sunday Worship Service',
          description: 'Our main worship service featuring inspiring music, prayer, and a message from God\'s Word.',
          current_topic: 'Current Series: YHWH - The Name of God',
          location: 'Main Sanctuary',
          leader: 'Pastor Steven Brondyke'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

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

  const serviceFeatures = [
    {
      icon: BookOpen,
      title: 'Biblical Teaching',
      description: 'Sound, expository preaching that brings God\'s Word to life'
    },
    {
      icon: Users,
      title: 'Fellowship',
      description: 'Warm, welcoming community where everyone belongs'
    },
    {
      icon: Church,
      title: 'Worship',
      description: 'Meaningful worship that honors God and inspires hearts'
    }
  ]

  if (loading) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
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
              backgroundImage: "url('https://images.unsplash.com/photo-1507692049790-de58290a4334?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
            }}
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-center mb-8"
            >
              <Link
                to="/ministries"
                className="inline-flex items-center text-white/80 hover:text-white transition-colors duration-200 mr-4"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Ministries
              </Link>
            </motion.div>
            
            <motion.div
              variants={fadeInUp}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}>
                Church Ministry
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
                Join us for worship, fellowship, and spiritual growth in our Sunday services
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Sunday Schedule */}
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
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Sunday Schedule</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Join us every Sunday for worship, Bible study, and fellowship
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="space-y-8"
            >
              {sundaySchedule.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                      <div className="flex items-center mb-4 lg:mb-0">
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                          <Clock className="h-6 w-6 text-primary-600" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-semibold text-primary-600">{service.title}</h3>
                          <p className="text-lg text-secondary-500">{service.time}</p>
                        </div>
                      </div>
                      <div className="text-sm text-secondary-500">
                        <p><strong>Location:</strong> {service.location}</p>
                        <p><strong>Leader:</strong> {service.leader}</p>
                      </div>
                    </div>
                    
                    <p className="text-secondary-700 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <p className="text-primary-800 font-medium">
                        <strong>Current Focus:</strong> {service.current_topic}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Features */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">What to Expect</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Discover what makes our church community special
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {serviceFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Visit Us</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                We'd love to welcome you to our church family
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="max-w-4xl mx-auto"
            >
              <div className="card">
                <div className="card-body">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MapPin className="h-8 w-8 text-primary-600" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Address</h3>
                      <p className="text-secondary-600">
                        355 McDonough Rd.<br />
                        Fayetteville, GA 30214
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Phone className="h-8 w-8 text-primary-600" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Phone</h3>
                      <p className="text-secondary-600">
                        (770) 461-0137
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="h-8 w-8 text-primary-600" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Email</h3>
                      <p className="text-secondary-600">
                        info@fayettebiblechurch.org
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <Link
                      to="/contact"
                      className="btn-primary inline-flex items-center group"
                    >
                      Get Directions
                      <ArrowLeft className="ml-2 h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ChurchMinistry
