import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Users, BookOpen, ArrowLeft, ExternalLink, CheckCircle, Star, Target } from 'lucide-react'

const SchoolMinistry: React.FC = () => {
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

  const schoolFeatures = [
    {
      icon: GraduationCap,
      title: 'Fully Accredited',
      description: 'Accredited by the Georgia Association of Christian Schools and the American Association of Christian Schools'
    },
    {
      icon: BookOpen,
      title: 'K3-12 Education',
      description: 'Comprehensive education from Pre-Kindergarten through 12th grade'
    },
    {
      icon: Users,
      title: 'Small Class Sizes',
      description: 'Personalized attention with dedicated, fully-certified teachers'
    },
    {
      icon: Target,
      title: 'Christian Environment',
      description: 'Distinctly Christian atmosphere that nurtures both academic and spiritual growth'
    }
  ]

  const programs = [
    {
      title: 'Pre-School',
      description: 'Early childhood education that builds a strong foundation for learning',
      features: ['Age-appropriate curriculum', 'Christian values integration', 'Social development']
    },
    {
      title: 'Elementary',
      description: 'Core academic subjects taught from a Christian worldview',
      features: ['Reading & Language Arts', 'Mathematics', 'Science & Social Studies', 'Bible Studies']
    },
    {
      title: 'Middle & High School',
      description: 'College-preparatory education with advanced coursework',
      features: ['Advanced Placement courses', 'College preparation', 'Leadership development', 'Athletics']
    }
  ]

  const quickFacts = [
    { label: 'Grades', value: 'K3-12' },
    { label: 'Accreditation', value: 'GACS & AACS' },
    { label: 'Office Hours', value: 'Mon-Fri 7:30 AM - 3:30 PM' },
    { label: 'Phone', value: '(770) 461-0137' }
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
              backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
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
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                Grace Christian Academy
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
                Providing excellence in Christian education as an extension of the Christian home
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* School Overview */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">About Grace Christian Academy</h2>
              <p className="text-xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
                Grace Christian Academy is a fully accredited, K3-12 academy that strives to provide an academically 
                rigorous, college-preparatory education in a distinctly Christian environment. Our dedicated faculty 
                and staff are committed to equipping the next generation for success and service to Jesus Christ.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            >
              {quickFacts.map((fact, index) => (
                <motion.div
                  key={fact.label}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{fact.label}</h3>
                  <p className="text-secondary-600">{fact.value}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {schoolFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Academic Programs */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Comprehensive education programs designed to nurture both academic excellence and spiritual growth
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {programs.map((program, index) => (
                <motion.div
                  key={program.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="card-body">
                    <h3 className="text-2xl font-semibold mb-4 text-green-600">{program.title}</h3>
                    <p className="text-secondary-700 mb-6 leading-relaxed">{program.description}</p>
                    <div className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-secondary-600">
                          <Star className="h-4 w-4 text-green-500 mr-2" />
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
              <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Learn More About Grace Christian Academy</h2>
                <p className="text-xl text-secondary-600 mb-8 leading-relaxed">
                  Visit our school website to learn more about admissions, programs, faculty, and how to enroll your child.
                </p>
                
                <div className="bg-green-50 p-8 rounded-xl mb-8">
                  <h3 className="text-2xl font-semibold mb-4 text-green-800">Ready to Get Started?</h3>
                  <p className="text-green-700 mb-6">
                    Contact Mrs. Carol Hall, our Director of Admissions, for more information about enrollment 
                    and to schedule a visit to our campus.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="https://gracechristian.info/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center group"
                    >
                      Visit School Website
                      <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                    <a
                      href="tel:7704610137"
                      className="btn-outline inline-flex items-center group"
                    >
                      Call (770) 461-0137
                    </a>
                  </div>
                </div>

                <div className="text-center">
                  <Link
                    to="/contact"
                    className="btn-outline inline-flex items-center group"
                  >
                    Contact Us for More Information
                    <ArrowLeft className="ml-2 h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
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

export default SchoolMinistry
