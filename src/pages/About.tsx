import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, BookOpen, Target, Clock } from 'lucide-react'

const About: React.FC = () => {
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

  const values = [
    {
      icon: Heart,
      title: 'Faith',
      description: 'We believe in the power of faith to transform lives and bring hope to our community.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building meaningful relationships and supporting one another in our spiritual journey.'
    },
    {
      icon: BookOpen,
      title: 'Growth',
      description: 'Continuous learning and spiritual development through Bible study and fellowship.'
    },
    {
      icon: Target,
      title: 'Service',
      description: 'Serving others with love and compassion, following Christ\'s example.'
    }
  ]

  const history = [
    {
      year: '1970',
      title: 'Foundation',
      description: 'Fayette Bible Church was founded by a small group of believers committed to spreading the Gospel.'
    },
    {
      year: '1985',
      title: 'School Established',
      description: 'Our Christian school opened its doors to provide quality education with Christian values.'
    },
    {
      year: '2000',
      title: 'Expansion',
      description: 'We expanded our facilities to better serve our growing congregation and community.'
    },
    {
      year: '2020',
      title: 'Digital Ministry',
      description: 'We embraced technology to reach more people through online services and resources.'
    }
  ]

  const leadership = [
    {
      name: 'Steven Brondyke',
      role: 'Senior Pastor',
      image: '/images/leadership/Steven Brondyke.jpg',
      bio: 'Steven is our pastor. He also serves as the Head of School at Grace Christian Academy, our largest outreach ministry. Steven earned his undergraduate and both of his graduate degrees from Liberty University in Lynchburg, Virginia. He is married to his wife, Amanda, and they have two daughters, Hannah and Katie. Steven is passionate about preaching the truth of the gospel, teaching God\'s word, and shepherding our church body. In addition, his two areas of specialized study are Systematic Theology and Pastoral Counseling.'
    },
    {
      name: 'Chris Hanners',
      role: 'Pastor',
      image: '/images/leadership/Chris Hanners.jpg',
      bio: 'Chris is one of our pastors. He also serves as the Assistant Principal at Grace Christian Academy. Chris is passionate about people, and is also passionate about Evangelism and outreach. Chris teaches Sunday School on Sunday mornings, and he also teaches Bible at our school. His heartbeat is for making sure that young people, specifically, are confronted with the truth of the gospel, each day, and that they are shown an example of Godly Christian living.'
    },
    {
      name: 'Josh Titus',
      role: 'Worship Leader',
      image: '/images/leadership/Josh Titus.jpg',
      bio: 'Josh is our worship leader. He graduated from Liberty University and serves as the Worship Leader at Fayette Bible Church. Josh leads the worship team on Sunday mornings and also assists with the youth program. He also leads worship in chapel at Grace Christian Academy each week.'
    }
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-accent-500 text-white">
        <div className="container-custom">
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
              About Our Church
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/90 leading-relaxed"
            >
              A community of believers dedicated to growing in faith, serving others, 
              and sharing the love of Christ with the world.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                For over 50 years, Fayette Bible Church has been a beacon of hope and faith in our community. 
                What started as a small group of believers has grown into a vibrant congregation that serves 
                both as a place of worship and a center for Christian education.
              </p>
              <p className="text-lg text-secondary-600 mb-8 leading-relaxed">
                Our church and school work together to nurture spiritual growth, provide quality education, 
                and serve our community with love and compassion. We believe that faith and education go 
                hand in hand, preparing individuals to make a positive impact in the world.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
                  <div className="text-secondary-600">Years of Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-secondary-600">Active Members</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <img
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Church building"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The principles that guide everything we do as a church community
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our History */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our History</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                A journey of faith, growth, and service to our community
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="relative"
            >
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>
              <div className="space-y-12">
                {history.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white p-6 rounded-lg shadow-lg">
                        <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-secondary-600">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 bg-primary-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10">
                      <Clock className="h-4 w-4 text-white" />
                    </div>
                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Leadership</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Meet the dedicated leaders who guide our church community
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {leadership.map((leader, index) => (
                <motion.div
                  key={leader.name}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="card text-center"
                >
                  <div className="card-body">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2">{leader.name}</h3>
                    <p className="text-primary-600 font-medium mb-4">{leader.role}</p>
                    <p className="text-secondary-600 text-sm leading-relaxed">{leader.bio}</p>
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
              Join Our Community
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
              <a
                href="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Plan Your Visit
              </a>
              <a
                href="/sermons"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Watch a Service
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
