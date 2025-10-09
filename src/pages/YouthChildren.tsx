import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, Heart, Calendar, ArrowLeft, Music, Gamepad2, Star } from 'lucide-react'

const YouthChildren: React.FC = () => {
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

  const youthPrograms = [
    {
      title: 'Youth Bible Study',
      description: 'Engaging Bible studies designed specifically for teenagers to help them grow in their faith and build lasting friendships.',
      time: 'Wednesday Evenings, 7:00 PM',
      age: 'Ages 13-18',
      features: ['Interactive discussions', 'Real-world applications', 'Peer fellowship', 'Mentorship opportunities']
    },
    {
      title: 'Youth Group Activities',
      description: 'Fun and meaningful activities that combine fellowship with spiritual growth and community service.',
      time: 'Various times throughout the month',
      age: 'Ages 13-18',
      features: ['Community service projects', 'Game nights', 'Outdoor adventures', 'Mission trips']
    }
  ]

  const childrenPrograms = [
    {
      title: 'Children\'s Sunday School',
      description: 'Age-appropriate Bible lessons and activities that help children learn about God\'s love and His Word.',
      time: 'Sundays, 9:30 AM',
      age: 'Ages 4-12',
      features: ['Bible stories', 'Crafts and activities', 'Memory verses', 'Prayer time']
    },
    {
      title: 'Children\'s Church',
      description: 'Special worship service designed for children during the main service, featuring music, stories, and interactive learning.',
      time: 'Sundays, 10:30 AM',
      age: 'Ages 4-12',
      features: ['Children\'s worship music', 'Interactive Bible stories', 'Object lessons', 'Take-home activities']
    },
    {
      title: 'Kids Club',
      description: 'Weekly program combining fun activities with spiritual growth, including games, crafts, and Bible study.',
      time: 'Wednesday Evenings, 6:30 PM',
      age: 'Ages 6-12',
      features: ['Team games', 'Bible crafts', 'Snack time', 'Character building']
    }
  ]

  const currentTopics = [
    {
      title: 'Youth: "Walking with Jesus"',
      description: 'Learning what it means to follow Christ in everyday life and make decisions that honor God.',
      scripture: 'John 14:6 - "I am the way, the truth, and the life."'
    },
    {
      title: 'Children: "God\'s Amazing Love"',
      description: 'Exploring how much God loves us and how we can share that love with others.',
      scripture: '1 John 4:19 - "We love because he first loved us."'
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
              backgroundImage: "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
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
                Youth & Children
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
                Nurturing the next generation through engaging programs, Bible studies, and meaningful fellowship
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Youth Programs */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Youth Programs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Empowering teenagers to grow in their faith and build lasting relationships
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {youthPrograms.map((program, index) => (
                <motion.div
                  key={program.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                        <Users className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-purple-600">{program.title}</h3>
                        <p className="text-sm text-secondary-500">{program.time} • {program.age}</p>
                      </div>
                    </div>
                    
                    <p className="text-secondary-700 mb-6 leading-relaxed">
                      {program.description}
                    </p>
                    
                    <div className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-secondary-600">
                          <Star className="h-4 w-4 text-purple-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Children Programs */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Children's Programs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Fun and engaging programs that help children learn about God's love
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {childrenPrograms.map((program, index) => (
                <motion.div
                  key={program.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                        <Heart className="h-6 w-6 text-pink-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-pink-600">{program.title}</h3>
                        <p className="text-sm text-secondary-500">{program.time} • {program.age}</p>
                      </div>
                    </div>
                    
                    <p className="text-secondary-700 mb-4 leading-relaxed">
                      {program.description}
                    </p>
                    
                    <div className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-secondary-600">
                          <Star className="h-4 w-4 text-pink-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Current Study Topics */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Current Study Topics</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                What we're learning together this month
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {currentTopics.map((topic, index) => (
                <motion.div
                  key={topic.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <h3 className="text-2xl font-semibold mb-4 text-primary-600">{topic.title}</h3>
                    <p className="text-secondary-700 mb-6 leading-relaxed">
                      {topic.description}
                    </p>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <p className="text-primary-800 font-medium">
                        <strong>Key Scripture:</strong> {topic.scripture}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Special Events */}
      <section className="section-padding bg-gradient-to-br from-purple-50 to-pink-50">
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Special Events</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Exciting events and activities throughout the year
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Summer Camp</h3>
                <p className="text-secondary-600">Annual week-long camp with games, Bible study, and fellowship</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Music className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Christmas Program</h3>
                <p className="text-secondary-600">Children and youth perform in our annual Christmas celebration</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gamepad2 className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Game Nights</h3>
                <p className="text-secondary-600">Monthly fun nights with games, food, and fellowship</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mission Projects</h3>
                <p className="text-secondary-600">Service opportunities to help others in our community</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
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
              className="text-center"
            >
              <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Your Kids Involved</h2>
                <p className="text-xl text-secondary-600 mb-8 leading-relaxed">
                  We'd love to welcome your children and teenagers into our programs. 
                  Contact us to learn more about how to get started.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="btn-primary inline-flex items-center group"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    Contact Us
                  </Link>
                  <Link
                    to="/events"
                    className="btn-outline inline-flex items-center group"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    View Events
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default YouthChildren
