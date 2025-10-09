import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Church, School, Users, Heart, ArrowRight, Calendar } from 'lucide-react'

const Ministries: React.FC = () => {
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

  const ministries = [
    {
      icon: Church,
      title: 'Church',
      description: 'Join us for worship, fellowship, and spiritual growth through our Sunday services and Bible studies.',
      features: ['Sunday Worship Service', 'Sunday Bible Study', 'Fellowship & Community'],
      href: '/ministries/church',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: School,
      title: 'School',
      description: 'Grace Christian Academy provides excellent Christian education from K3-12 in a nurturing environment.',
      features: ['K3-12 Education', 'Fully Accredited', 'Christian Environment'],
      href: '/ministries/school',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      title: 'Youth & Children',
      description: 'Engaging programs designed to help young people grow in their faith and build lasting relationships.',
      features: ['Youth Bible Studies', 'Children\'s Programs', 'Sunday School'],
      href: '/ministries/youth-children',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
            }}
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}
            >
              Our Ministries
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
              style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}
            >
              Discover how you can grow in faith, serve others, and be part of our vibrant Christian community
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Ministries Overview */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Ministry Areas</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Explore the different ways we serve our community and help people grow in their relationship with Christ
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {ministries.map((ministry, index) => (
                <motion.div
                  key={ministry.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card group hover:shadow-xl transition-all duration-300"
                >
                  <div className="card-body text-center">
                    <div className={`w-20 h-20 bg-gradient-to-r ${ministry.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <ministry.icon className="h-10 w-10 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary-600 transition-colors duration-200">
                      {ministry.title}
                    </h3>
                    
                    <p className="text-secondary-600 mb-6 leading-relaxed">
                      {ministry.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {ministry.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-secondary-500">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      to={ministry.href}
                      className="btn-primary inline-flex items-center group"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center"
          >
            <motion.div
              variants={fadeInUp}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Involved</h2>
              <p className="text-xl text-secondary-600 mb-8 leading-relaxed">
                Ready to be part of our ministry? Whether you're looking to grow in your faith, 
                serve others, or find community, we have a place for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="btn-primary text-lg px-8 py-4 inline-flex items-center group"
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Join Our Community
                </Link>
                <Link
                  to="/events"
                  className="btn-outline text-lg px-8 py-4 inline-flex items-center group"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  View Events
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Ministries
