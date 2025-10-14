import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Calendar, Users, BookOpen, ArrowRight, Church, School, Heart, User, Tag, Youtube } from 'lucide-react'
import { useSermons } from '../hooks/useSupabase'
import YouTubeEmbed from '../components/YouTubeEmbed'
import { supabase } from '../lib/supabase'

// Icon mapping
const iconMap: Record<string, any> = {
  Heart,
  Users,
  BookOpen,
  Church,
  School,
  ArrowRight
}

const Home: React.FC = () => {
  const { sermons, loading: sermonsLoading } = useSermons()
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
  
  // Get the 3 latest sermons based on date
  const latestSermons = sermons?.slice(0, 3) || []

  // Home page content state
  const [hero, setHero] = useState({ main_title: 'Fayette Bible Church', subtitle: 'A community of believers growing in faith, hope, and love.', background_image_url: '/images/bible-cross-background.jpg' })
  const [mission, setMission] = useState({ section_title: 'Our Mission', mission_text: 'To create a welcoming community where people can grow in their relationship with God.' })
  const [pillars, setPillars] = useState<any[]>([])
  const [welcomeCards, setWelcomeCards] = useState<any[]>([])
  const [cta, setCta] = useState({ title: 'Ready to Join Us?', description: 'We\'d love to welcome you to our church family.', primary_button_text: 'Plan Your Visit', primary_button_url: '/contact', secondary_button_text: 'View Events', secondary_button_url: '/events' })

  useEffect(() => {
    fetchHomeContent()
  }, [])

  const fetchHomeContent = async () => {
    try {
      // Fetch all home content
      const [heroData, missionData, pillarsData, cardsData, ctaData] = await Promise.all([
        supabase.from('home_hero').select('*').eq('is_active', true).single(),
        supabase.from('home_mission').select('*').eq('is_active', true).single(),
        supabase.from('home_mission_pillars').select('*').eq('is_active', true).order('order_index'),
        supabase.from('home_welcome_cards').select('*').eq('is_active', true).order('order_index'),
        supabase.from('home_cta').select('*').eq('is_active', true).single()
      ])

      if ((heroData as any).data) setHero((heroData as any).data)
      if ((missionData as any).data) setMission((missionData as any).data)
      if ((pillarsData as any).data) setPillars((pillarsData as any).data)
      if ((cardsData as any).data) setWelcomeCards((cardsData as any).data)
      if ((ctaData as any).data) setCta((ctaData as any).data)
    } catch (error) {
      console.error('Error fetching home content:', error)
      // Use defaults (already set in state)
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
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${hero.background_image_url}')`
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
              <span className="text-white drop-shadow-2xl">Welcome to</span>{' '}
              <span className="gradient-text bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-400 drop-shadow-2xl">
                {hero.main_title}
              </span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl mb-8 text-white max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
            >
              {hero.subtitle}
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
              {mission.section_title}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-secondary-600 leading-relaxed mb-8"
            >
              {mission.mission_text}
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
            >
              {(pillars.length > 0 ? pillars : [
                { title: 'Faith', description: 'Growing deeper in our relationship with God', icon: 'Heart', color_scheme: 'primary' },
                { title: 'Community', description: 'Building meaningful relationships with others', icon: 'Users', color_scheme: 'accent' },
                { title: 'Growth', description: 'Learning and growing together in Christ', icon: 'BookOpen', color_scheme: 'secondary' }
              ]).map((pillar: any) => {
                const Icon = iconMap[pillar.icon] || Heart
                const colorClass = pillar.color_scheme === 'accent' ? 'accent' : pillar.color_scheme === 'secondary' ? 'secondary' : 'primary'
                return (
                  <div key={pillar.title} className="text-center">
                    <div className={`w-16 h-16 bg-${colorClass}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <Icon className={`h-8 w-8 text-${colorClass}-600`} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{pillar.title}</h3>
                    <p className="text-secondary-600">{pillar.description}</p>
                  </div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Latest Sermons */}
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

            {sermonsLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-secondary-600">Loading latest sermons...</p>
              </div>
            ) : latestSermons.length > 0 ? (
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {latestSermons.map((sermon, index) => (
                  <motion.div
                    key={sermon.id}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                    className="card overflow-hidden group"
                  >
                    <div className="relative">
                      {playingVideoId === sermon.id && sermon.video_url ? (
                        // Show video player when this sermon is playing
                        <div className="w-full h-48">
                          <YouTubeEmbed 
                            videoUrl={sermon.video_url} 
                            title={sermon.title}
                            className="w-full h-full"
                          />
                        </div>
                      ) : (
                        // Show thumbnail with play button
                        <div className="relative w-full h-48">
                          <img
                            src={sermon.series?.imageUrl || '/api/placeholder/400/225'}
                            alt={sermon.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <button
                              onClick={() => setPlayingVideoId(sermon.id)}
                              className="bg-white/20 hover:bg-white/30 rounded-full p-4 transition-colors duration-200"
                            >
                              <Play className="h-12 w-12 text-white" />
                            </button>
                          </div>
                          <div className="absolute top-4 left-4 bg-primary-600 text-white px-2 py-1 rounded text-sm font-medium">
                            {sermon.series?.name || 'Sermon Series'}
                          </div>
                          {playingVideoId && playingVideoId !== sermon.id && (
                            <button
                              onClick={() => setPlayingVideoId(sermon.id)}
                              className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
                            >
                              <Play className="h-8 w-8 text-white" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="card-body">
                      <div className="flex items-center mb-2">
                        <Tag className="h-4 w-4 text-primary-600 mr-2" />
                        <span className="text-primary-600 font-medium text-sm">
                          {sermon.series?.name || 'Sermon Series'}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors duration-200">
                        {sermon.title}
                      </h3>
                      <p className="text-secondary-600 mb-2 flex items-center">
                        <User className="h-4 w-4 mr-2" />
                        {sermon.speaker}
                      </p>
                      <p className="text-sm text-secondary-500 flex items-center mb-4">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(sermon.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <div className="flex flex-col gap-2">
                        {sermon.video_url ? (
                          <>
                            <button
                              onClick={() => setPlayingVideoId(playingVideoId === sermon.id ? null : sermon.id)}
                              className="btn-primary text-sm px-4 py-2 inline-flex items-center justify-center"
                            >
                              <Play className="h-4 w-4 mr-2" />
                              {playingVideoId === sermon.id ? 'Hide Video' : 'Play Video'}
                            </button>
                            <a
                              href={sermon.video_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline text-sm px-4 py-2 inline-flex items-center justify-center"
                            >
                              <Youtube className="h-4 w-4 mr-2" />
                              Watch on YouTube
                            </a>
                          </>
                        ) : (
                          <button className="btn-primary text-sm px-4 py-2 inline-flex items-center justify-center" disabled>
                            <Play className="h-4 w-4 mr-2" />
                            Video Coming Soon
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                variants={fadeInUp}
                className="text-center py-12"
              >
                <p className="text-secondary-600 mb-4">No sermons available at the moment.</p>
                <p className="text-sm text-secondary-500">Check back soon for our latest messages.</p>
              </motion.div>
            )}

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
              {cta.title}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              {cta.description}
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to={cta.primary_button_url}
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                {cta.primary_button_text}
              </Link>
              {cta.secondary_button_text && cta.secondary_button_url && (
                <Link
                  to={cta.secondary_button_url}
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
                >
                  {cta.secondary_button_text}
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
