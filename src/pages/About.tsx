import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, BookOpen, Target, Cross, Book } from 'lucide-react'
import { supabase } from '../lib/supabase'

// Icon mapping
const iconMap: Record<string, any> = {
  Heart,
  Users,
  BookOpen,
  Target,
  Cross,
  Book
}

const About: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [storyContent, setStoryContent] = useState('')
  const [values, setValues] = useState<any[]>([])
  const [missionPoints, setMissionPoints] = useState<any[]>([])
  const [beliefs, setBeliefs] = useState<any[]>([])

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      // Fetch story
      const { data: storyData } = await supabase
        .from('about_sections')
        .select('*')
        .eq('section_key', 'our_story')
        .single()
      
      if (storyData) setStoryContent((storyData as any).content)

      // Fetch values
      const { data: valuesData } = await supabase
        .from('about_values')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (valuesData) setValues(valuesData.map((v: any) => ({
        icon: iconMap[v.icon] || Heart,
        title: v.title,
        description: v.description
      })))

      // Fetch mission
      const { data: missionData } = await supabase
        .from('about_mission')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (missionData) setMissionPoints(missionData.map((m: any) => ({
        icon: iconMap[m.icon] || Cross,
        title: m.title,
        description: m.description
      })))

      // Fetch beliefs
      const { data: beliefsData } = await supabase
        .from('about_beliefs')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (beliefsData) setBeliefs(beliefsData)

    } catch (error) {
      console.error('Error fetching about content:', error)
      // Set default fallbacks
      setDefaultContent()
    } finally {
      setLoading(false)
    }
  }

  const setDefaultContent = () => {
    setStoryContent('Welcome to Fayette Bible Church, where faith meets community in the heart of Fayetteville, Georgia.')
    setValues([
      { icon: Heart, title: 'Faith', description: 'We believe in the power of faith to transform lives and bring hope to our community.' },
      { icon: Users, title: 'Community', description: 'Building meaningful relationships and supporting one another in our spiritual journey.' },
      { icon: BookOpen, title: 'Growth', description: 'Continuous learning and spiritual development through Bible study and fellowship.' },
      { icon: Target, title: 'Service', description: 'Serving others with love and compassion, following Christ\'s example.' }
    ])
    setMissionPoints([
      { icon: Cross, title: 'Salvation', description: 'Bring people to salvation through Jesus Christ' },
      { icon: Book, title: 'Bible Teaching', description: 'Teach sound Bible principles that will nurture a believer\'s spiritual gifts' },
      { icon: Heart, title: 'Living Example', description: 'Teach believers how to be Christ-like by serving others' }
    ])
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
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}
            >
              About Our Church
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-lg"
              style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.8)' }}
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
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
              ) : (
                <p className="text-lg text-secondary-600 mb-8 leading-relaxed whitespace-pre-wrap">
                  {storyContent}
                </p>
              )}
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

      {/* Our Mission */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Mission</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The three pillars that guide our ministry and define our purpose
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {missionPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <point.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{point.title}</h3>
                  <p className="text-secondary-600 leading-relaxed">{point.description}</p>
                </motion.div>
              ))}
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

      {/* Our Beliefs */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Beliefs</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                The fundamental doctrines and principles that guide our faith and practice
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="space-y-8"
            >
              {beliefs.map((belief, index) => (
                <motion.div
                  key={belief.title}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.05 }}
                  className="card"
                >
                  <div className="card-body">
                    <h3 className="text-2xl font-semibold mb-4 text-primary-600">{belief.title}</h3>
                    <p className="text-secondary-700 mb-4 leading-relaxed">{belief.description}</p>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <p className="text-sm text-primary-700 font-medium">
                        <span className="font-semibold">Scripture References:</span> {belief.verses}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-12 p-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl"
            >
              <h3 className="text-2xl font-semibold mb-4 text-center">The Plan of Salvation</h3>
              <p className="text-secondary-700 mb-6 text-center">
                The general plan of salvation as believed and practiced by Fayette Bible Church:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">1</div>
                    <p className="text-secondary-700">All men are sinners. <span className="text-primary-600 font-medium">Isaiah 64:6; Romans 3:10,23</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">2</div>
                    <p className="text-secondary-700">The penalty of sin is death–separation from God. <span className="text-primary-600 font-medium">Romans 6:23; Revelation 20:15</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">3</div>
                    <p className="text-secondary-700">One must be perfect to enter Heaven. <span className="text-primary-600 font-medium">Revelation 21:27</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">4</div>
                    <p className="text-secondary-700">Man can do nothing of himself to obtain this perfection. <span className="text-primary-600 font-medium">Ephesians 2:8,9</span></p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">5</div>
                    <p className="text-secondary-700">God provided a sin-bearer in Christ and imputes His own righteousness to the one who believes in Christ. <span className="text-primary-600 font-medium">II Corinthians 5:21; I Peter 2:24</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">6</div>
                    <p className="text-secondary-700">Man must believe on the Lord Jesus Christ as the sole source of salvation in order to be saved. <span className="text-primary-600 font-medium">John 3:16; Acts 13:38,39</span></p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">7</div>
                    <p className="text-secondary-700">The believer in Christ can be certain of his salvation now. Once saved he cannot be lost because eternal life is ETERNAL. <span className="text-primary-600 font-medium">John 10:28; I John 5:12,13</span></p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-secondary-600 mt-6 text-center italic">
                <strong>Note:</strong> These are not steps in leading a person to Christ, but a general plan that has proven successful in practice, with emphasis shifted depending on the individual's need.
              </p>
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
