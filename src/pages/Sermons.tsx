import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Calendar, User, Tag, ArrowRight, Headphones, Youtube } from 'lucide-react'
import { useSermonSeries, useSermons } from '../hooks/useSupabase'
import YouTubeEmbed from '../components/YouTubeEmbed'

const Sermons: React.FC = () => {
  const { series, loading: seriesLoading, error: seriesError } = useSermonSeries()
  const { sermons } = useSermons()
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)

  // Fallback data in case Supabase is not working
  const fallbackSeries = [
    {
      id: '1',
      name: 'YHWH',
      description: 'A deep exploration of the name of God and what it means for our lives today.',
      imageUrl: 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/YHWH.jpg',
      speaker: 'Pastor Steven Brondyke',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      isActive: true,
      orderIndex: 1,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      latestSermonDate: '2024-03-31'
    },
    {
      id: '2',
      name: 'Perspective & Purpose',
      description: 'Discovering God\'s perspective on our lives and finding our true purpose in Him.',
      imageUrl: 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Perspective & Purpose.jpg',
      speaker: 'Pastor Steven Brondyke',
      startDate: '2024-04-01',
      endDate: '2024-06-30',
      isActive: true,
      orderIndex: 2,
      createdAt: '2024-04-01T00:00:00Z',
      updatedAt: '2024-04-01T00:00:00Z',
      latestSermonDate: '2024-06-30'
    },
    {
      id: '3',
      name: 'New Beginnings',
      description: 'A series about fresh starts, new seasons, and the hope found in new beginnings with God.',
      imageUrl: 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/New Beginnings.jpg',
      speaker: 'Pastor Steven Brondyke',
      startDate: '2024-07-01',
      endDate: '2024-09-30',
      isActive: true,
      orderIndex: 3,
      createdAt: '2024-07-01T00:00:00Z',
      updatedAt: '2024-07-01T00:00:00Z',
      latestSermonDate: '2024-09-30'
    },
    {
      id: '4',
      name: 'The Life of the Church',
      description: 'Exploring what it means to be the body of Christ and live in authentic Christian community.',
      imageUrl: 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/The Life of the Church.jpg',
      speaker: 'Pastor Steven Brondyke',
      startDate: '2024-10-01',
      endDate: '2024-12-31',
      isActive: true,
      orderIndex: 4,
      createdAt: '2024-10-01T00:00:00Z',
      updatedAt: '2024-10-01T00:00:00Z',
      latestSermonDate: '2024-12-31'
    },
    {
      id: '5',
      name: 'Emmanuel God With Us',
      description: 'A Christmas series celebrating the incarnation and what it means that God is with us.',
      imageUrl: 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Emmanuel God With Us.jpg',
      speaker: 'Pastor Steven Brondyke',
      startDate: '2024-12-01',
      endDate: '2024-12-31',
      isActive: true,
      orderIndex: 5,
      createdAt: '2024-12-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z',
      latestSermonDate: '2024-12-31'
    }
  ]

  // Use fallback data if Supabase data is not available
  const displaySeries = series && series.length > 0 ? series : fallbackSeries

  // Debug logging (remove in production)
  // console.log('Sermons component - series:', series)
  // console.log('Sermons component - seriesLoading:', seriesLoading)
  // console.log('Sermons component - seriesError:', seriesError)
  // console.log('Sermons component - displaySeries:', displaySeries)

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

  // Get the latest sermon
  const latestSermon = sermons?.[0]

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
            animate="animate"
            variants={staggerChildren}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}
            >
              Sermons
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-lg"
              style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}
            >
              Listen to our latest sermon or browse our sermon archive.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Latest Sermon */}
      {latestSermon && (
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
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Sermon</h2>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="max-w-4xl mx-auto"
              >
                <div className="card overflow-hidden group">
                  <div className="flex flex-col lg:flex-row">
                    {/* Video/Thumbnail Section */}
                    <div className="lg:w-1/2">
                      <div className="relative h-64 lg:h-80">
                        {playingVideoId === latestSermon.id && latestSermon.video_url ? (
                          // Show video player when this sermon is playing
                          <div className="w-full h-full">
                            <YouTubeEmbed 
                              videoUrl={latestSermon.video_url} 
                              title={latestSermon.title}
                              className="w-full h-full"
                            />
                          </div>
                        ) : (
                          // Show thumbnail with play button
                          <div className="relative w-full h-full">
                            <img
                              src={latestSermon.series?.imageUrl || '/api/placeholder/600/400'}
                              alt={latestSermon.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <button
                                onClick={() => setPlayingVideoId(latestSermon.id)}
                                className="bg-white/20 hover:bg-white/30 rounded-full p-6 transition-colors duration-200"
                              >
                                <Play className="h-16 w-16 text-white" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:w-1/2 p-8">
                      <div className="flex items-center mb-4">
                        <Tag className="h-5 w-5 text-primary-600 mr-2" />
                        <span className="text-primary-600 font-medium">
                          {latestSermon.series?.name || 'Sermon Series'}
                        </span>
                      </div>
                      
                      <h3 className="text-3xl font-bold mb-4 group-hover:text-primary-600 transition-colors duration-200">
                        {latestSermon.title}
                      </h3>
                      
                      <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                        {latestSermon.description}
                      </p>

                      <div className="flex items-center justify-between text-secondary-500 mb-6">
                        <div className="flex items-center">
                          <User className="h-5 w-5 mr-2" />
                          <span className="font-medium">{latestSermon.speaker}</span>
                        </div>
                            <div className="flex items-center">
                              <Calendar className="h-5 w-5 mr-2" />
                              <span>
                                {new Date(latestSermon.date).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        {latestSermon.video_url ? (
                          <>
                            <button
                              onClick={() => setPlayingVideoId(playingVideoId === latestSermon.id ? null : latestSermon.id)}
                              className="btn-primary text-lg px-6 py-3 inline-flex items-center group"
                            >
                              <Play className="h-5 w-5 mr-2" />
                              {playingVideoId === latestSermon.id ? 'Hide Video' : 'Play Video'}
                            </button>
                            <a
                              href={latestSermon.video_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline text-lg px-6 py-3 inline-flex items-center group"
                            >
                              <Youtube className="h-5 w-5 mr-2" />
                              Watch on YouTube
                            </a>
                          </>
                        ) : (
                          <button className="btn-primary text-lg px-6 py-3 inline-flex items-center group">
                            <Play className="h-5 w-5 mr-2" />
                            Watch Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Subscribe Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Subscribe to the podcast or video channel
            </motion.h2>
            
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="#"
                className="btn-outline inline-flex items-center px-6 py-3"
              >
                <Youtube className="h-5 w-5 mr-2" />
                YouTube
              </a>
              <a
                href="#"
                className="btn-outline inline-flex items-center px-6 py-3"
              >
                <Headphones className="h-5 w-5 mr-2" />
                iTunes
              </a>
              <a
                href="#"
                className="btn-outline inline-flex items-center px-6 py-3"
              >
                <Play className="h-5 w-5 mr-2" />
                Podbean
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

          {/* Browse More Sermons */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Browse More Sermons</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Explore our sermon series and discover messages that speak to your heart
              </p>
              {(!series || series.length === 0) && (
                <p className="text-sm text-yellow-600 mt-2">
                  Using fallback data - Supabase connection may be unavailable
                </p>
              )}
            </motion.div>

            {seriesLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-secondary-600">Loading sermon series...</p>
              </div>
            ) : seriesError ? (
              <div className="text-center py-12">
                <p className="text-red-600 mb-4">Error loading sermon series: {seriesError}</p>
                <p className="text-secondary-600">Please check your Supabase connection.</p>
              </div>
            ) : !displaySeries || displaySeries.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-secondary-600 mb-4">No sermon series found.</p>
                <p className="text-sm text-secondary-500">Series data: {JSON.stringify(displaySeries)}</p>
              </div>
            ) : (
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {displaySeries?.map((sermonSeries, index) => {
                  // Use the imageUrl from the database (Supabase Storage)
                  const getImagePath = (sermonSeries: any) => {
                    // Use the image_url from the database if available, otherwise fallback
                    return sermonSeries.imageUrl || sermonSeries.image_url || '/api/placeholder/400/225'
                  }

                  return (
                    <motion.div
                      key={sermonSeries.id}
                      variants={fadeInUp}
                      transition={{ delay: index * 0.1 }}
                      className="card overflow-hidden group"
                    >
                      <Link to={`/sermons/series/${sermonSeries.id}`}>
                        <div className="relative">
                          <img
                            src={getImagePath(sermonSeries)}
                            alt={sermonSeries.name}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = '/api/placeholder/400/225'
                              e.currentTarget.alt = 'Image not available'
                            }}
                            onLoad={(e) => {
                              e.currentTarget.style.opacity = '1'
                            }}
                            style={{ opacity: 0, transition: 'opacity 0.3s' }}
                          />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <ArrowRight className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="card-body">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors duration-200">
                          {sermonSeries.name}
                        </h3>
                        <p className="text-secondary-600 mb-4 line-clamp-3">
                          {sermonSeries.description}
                        </p>
                            <div className="flex items-center justify-between text-sm text-secondary-500 mb-2">
                              {sermonSeries.latestSermonDate && (
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  <span>
                                    Latest: {new Date(sermonSeries.latestSermonDate).toLocaleDateString('en-US', {
                                      month: 'long',
                                      year: 'numeric'
                                    })}
                                  </span>
                                </div>
                              )}
                              <div className="flex items-center text-primary-600 font-medium ml-auto">
                                View Series
                                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                              </div>
                            </div>
                            {sermonSeries.speaker && (
                              <div className="flex items-center text-sm text-secondary-600">
                                <User className="h-4 w-4 mr-1" />
                                <span>{sermonSeries.speaker}</span>
                              </div>
                            )}
                        </div>
                      </Link>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}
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
              Join Us This Sunday
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 text-white/90"
            >
              Experience worship in person or join us online for our live services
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
                to="/events"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                View Service Times
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Sermons
