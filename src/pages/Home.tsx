import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Calendar, Users, BookOpen, ArrowRight, Church, School, Heart } from 'lucide-react'

const Home: React.FC = () => {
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

  const featuredSermons = [
    {
      id: '1',
      title: 'Walking in Faith',
      speaker: 'Pastor John Smith',
      date: '2024-01-07',
      thumbnailUrl: '/api/placeholder/400/225',
      duration: '45:30'
    },
    {
      id: '2',
      title: 'The Power of Hope',
      speaker: 'Pastor Sarah Johnson',
      date: '2024-01-14',
      thumbnailUrl: '/api/placeholder/400/225',
      duration: '42:15'
    },
    {
      id: '3',
      title: 'Love in Action',
      speaker: 'Pastor Mike Davis',
      date: '2024-01-21',
      thumbnailUrl: '/api/placeholder/400/225',
      duration: '38:45'
    }
  ]

  const upcomingEvents = [
    {
      id: '1',
      title: 'Sunday Morning Service',
      date: '2024-01-28',
      time: '10:00 AM',
      location: 'Main Sanctuary'
    },
    {
      id: '2',
      title: 'Youth Group Meeting',
      date: '2024-01-30',
      time: '7:00 PM',
      location: 'Youth Center'
    },
    {
      id: '3',
      title: 'Community Outreach',
      date: '2024-02-03',
      time: '9:00 AM',
      location: 'Downtown Fayette'
    }
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-secondary-900/80" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-custom text-center text-white">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerChildren}
            className="max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow-lg"
            >
              Welcome to{' '}
              <span className="gradient-text bg-gradient-to-r from-accent-400 to-accent-200">
                Fayette Bible Church
              </span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl mb-8 text-secondary-100 max-w-3xl mx-auto leading-relaxed"
            >
              A community of believers growing in faith, hope, and love. 
              Join us as we worship, learn, and serve together.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/about"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center group"
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              
              <Link
                to="/sermons"
                className="btn-outline text-lg px-8 py-4 inline-flex items-center group border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Sermons
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Statement */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Our Mission
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-secondary-600 leading-relaxed mb-8"
            >
              To create a welcoming community where people can grow in their relationship with God, 
              connect with others, and make a positive impact in our world through faith, hope, and love.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Faith</h3>
                <p className="text-secondary-600">Growing deeper in our relationship with God</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Community</h3>
                <p className="text-secondary-600">Building meaningful relationships with others</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Growth</h3>
                <p className="text-secondary-600">Learning and growing together in Christ</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Sermons */}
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
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Sermons</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Join us in worship and discover God's word through our weekly messages
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredSermons.map((sermon, index) => (
                <motion.div
                  key={sermon.id}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card overflow-hidden group"
                >
                  <div className="relative">
                    <img
                      src={sermon.thumbnailUrl}
                      alt={sermon.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {sermon.duration}
                    </div>
                  </div>
                  <div className="card-body">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors duration-200">
                      {sermon.title}
                    </h3>
                    <p className="text-secondary-600 mb-2">{sermon.speaker}</p>
                    <p className="text-sm text-secondary-500">
                      {new Date(sermon.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="text-center mt-12"
            >
              <Link
                to="/sermons"
                className="btn-primary inline-flex items-center group"
              >
                View All Sermons
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Church & School */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <div className="flex items-center mb-6">
                <Church className="h-12 w-12 text-primary-600 mr-4" />
                <h2 className="text-4xl font-bold">Our Church</h2>
              </div>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                A vibrant community of believers committed to growing in faith and serving others. 
                We offer worship services, Bible studies, and various ministries for all ages.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                  <span>Sunday Worship Services</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                  <span>Bible Study Groups</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                  <span>Community Outreach</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                  <span>Youth & Children's Programs</span>
                </li>
              </ul>
              <Link
                to="/about"
                className="btn-primary inline-flex items-center group"
              >
                Learn More About Our Church
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:order-first">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Church building"
                  className="rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-sm">Years of Service</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-20"
          >
            <motion.div variants={fadeInUp}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="School children"
                  className="rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent-500 text-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold">200+</div>
                  <div className="text-sm">Students</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <div className="flex items-center mb-6">
                <School className="h-12 w-12 text-accent-600 mr-4" />
                <h2 className="text-4xl font-bold">Our School</h2>
              </div>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                Providing quality Christian education that nurtures both academic excellence and 
                spiritual growth. We prepare students for success in life and service to God.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
                  <span>Pre-K through 12th Grade</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
                  <span>Christian Values Integration</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
                  <span>Small Class Sizes</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
                  <span>Extracurricular Activities</span>
                </li>
              </ul>
              <Link
                to="/school"
                className="btn-accent inline-flex items-center group"
              >
                Learn More About Our School
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-primary-600 text-white">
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
              <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                Join us for worship, fellowship, and community events
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-300"
                >
                  <div className="flex items-center mb-4">
                    <Calendar className="h-6 w-6 text-accent-400 mr-3" />
                    <div>
                      <h3 className="text-xl font-semibold">{event.title}</h3>
                      <p className="text-primary-200">{event.location}</p>
                    </div>
                  </div>
                  <div className="text-primary-100">
                    <p className="font-medium">{event.time}</p>
                    <p className="text-sm">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="text-center mt-12"
            >
              <Link
                to="/events"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center group"
              >
                View All Events
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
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
              Ready to Join Our Community?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              We'd love to welcome you to our church family. Come as you are and discover 
              the joy of growing in faith together.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Plan Your Visit
              </Link>
              <Link
                to="/about"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
