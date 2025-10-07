import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Users, BookOpen, Award, Heart, Star } from 'lucide-react'

const School: React.FC = () => {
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

  const programs = [
    {
      name: 'Pre-Kindergarten',
      ageRange: '3-4 years',
      description: 'A nurturing environment where young children learn through play and discovery.',
      features: ['Small class sizes', 'Christian values', 'Play-based learning', 'Social development']
    },
    {
      name: 'Elementary School',
      ageRange: 'K-5th Grade',
      description: 'Building strong academic foundations with Christian character development.',
      features: ['Core subjects', 'Bible study', 'Art & music', 'Physical education']
    },
    {
      name: 'Middle School',
      ageRange: '6th-8th Grade',
      description: 'Preparing students for high school with rigorous academics and spiritual growth.',
      features: ['Advanced courses', 'Leadership opportunities', 'Sports programs', 'Community service']
    },
    {
      name: 'High School',
      ageRange: '9th-12th Grade',
      description: 'College preparation with a focus on Christian worldview and character.',
      features: ['College prep', 'AP courses', 'Extracurriculars', 'Mentorship programs']
    }
  ]

  const stats = [
    { number: '200+', label: 'Students' },
    { number: '15:1', label: 'Student-Teacher Ratio' },
    { number: '95%', label: 'College Acceptance Rate' },
    { number: '25+', label: 'Years of Excellence' }
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-accent-500 to-primary-600 text-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              variants={fadeInUp}
              className="flex justify-center mb-6"
            >
              <GraduationCap className="h-16 w-16 text-accent-200" />
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              Fayette Bible School
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/90 leading-relaxed"
            >
              Excellence in education with Christian values. Preparing students for success in life and service to God.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                At Fayette Bible School, we are committed to providing a Christ-centered education 
                that nurtures both academic excellence and spiritual growth. Our mission is to 
                prepare students to be leaders who serve God and others with integrity, wisdom, and love.
              </p>
              <p className="text-lg text-secondary-600 mb-8 leading-relaxed">
                We believe that education is not just about acquiring knowledge, but about developing 
                character, critical thinking skills, and a heart for service. Our students graduate 
                ready to make a positive impact in their communities and the world.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Heart className="h-6 w-6 text-primary-600 mr-3" />
                  <span className="text-lg">Christ-centered education</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-6 w-6 text-primary-600 mr-3" />
                  <span className="text-lg">Academic excellence</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-primary-600 mr-3" />
                  <span className="text-lg">Character development</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Students in classroom"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                From Pre-K to High School, we offer comprehensive education programs for every age
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {programs.map((program, index) => (
                <motion.div
                  key={program.name}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <div className="flex items-center mb-4">
                      <GraduationCap className="h-8 w-8 text-primary-600 mr-3" />
                      <div>
                        <h3 className="text-xl font-semibold">{program.name}</h3>
                        <p className="text-primary-600 font-medium">{program.ageRange}</p>
                      </div>
                    </div>
                    <p className="text-secondary-600 mb-6 leading-relaxed">{program.description}</p>
                    <ul className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Star className="h-4 w-4 text-accent-500 mr-2 flex-shrink-0" />
                          <span className="text-sm text-secondary-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Fayette Bible School?</h2>
              <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                Discover what makes our school special and why families choose us for their children's education
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: Award,
                  title: 'Academic Excellence',
                  description: 'Rigorous curriculum with high academic standards and college preparation'
                },
                {
                  icon: Heart,
                  title: 'Christian Values',
                  description: 'Integration of biblical principles and character development in all subjects'
                },
                {
                  icon: Users,
                  title: 'Small Class Sizes',
                  description: 'Personalized attention with low student-to-teacher ratios'
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-primary-100 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-br from-accent-500 to-primary-600 text-white">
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
              Ready to Enroll?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              Join our school family and give your child the gift of a Christ-centered education
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Schedule a Visit
              </a>
              <a
                href="/contact"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Request Information
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default School
