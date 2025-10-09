import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Calendar, Clock, User, Tag, ArrowLeft, Youtube } from 'lucide-react'
import { useSermonsBySeries } from '../hooks/useSupabase'
import YouTubeEmbed from '../components/YouTubeEmbed'

const SermonSeries: React.FC = () => {
  const { seriesId } = useParams<{ seriesId: string }>()
  const { sermons, loading, error } = useSermonsBySeries(seriesId || '')
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)

  const series = sermons?.[0]?.series // Get series info from the first sermon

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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
        <p className="ml-4 text-lg text-secondary-700">Loading series...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-600 mb-4">Error Loading Series</h2>
        <p className="text-secondary-700">{error}</p>
        <Link to="/sermons" className="btn-primary mt-8">Back to Sermons</Link>
      </div>
    )
  }

  if (!series) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-secondary-800 mb-4">Series Not Found</h2>
        <p className="text-secondary-700">The sermon series you are looking for does not exist.</p>
        <Link to="/sermons" className="btn-primary mt-8">Back to Sermons</Link>
      </div>
    )
  }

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
              {series.name}
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8"
            >
              {series.description || 'Explore this collection of sermons'}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex items-center space-x-6 text-white/80"
            >
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <span>{sermons?.length || 0} Sermons</span>
              </div>
              {series.speaker && (
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  <span>{series.speaker}</span>
                </div>
              )}
              {series.startDate && (
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  <span>
                    {new Date(series.startDate).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              )}
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-8">
              <Link to="/sermons" className="btn-outline inline-flex items-center">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to All Series
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Series Image */}
      {series.imageUrl && (
        <section className="py-8 bg-white">
          <div className="container-custom">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-4xl mx-auto"
            >
              <img
                src={series.imageUrl}
                alt={series.name}
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Sermons List */}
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
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Sermons in This Series</h2>
              <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
                Listen to each message in this series in order
              </p>
            </motion.div>

            {sermons && sermons.length > 0 ? (
              <motion.div
                variants={fadeInUp}
                className="space-y-6"
              >
                {sermons.map((sermon, index) => (
                  <motion.div
                    key={sermon.id}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                    className="card overflow-hidden group"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Video/Thumbnail Section */}
                      <div className="md:w-80 flex-shrink-0">
                        <div className="relative h-48 md:h-64">
                          {playingVideoId === sermon.id && sermon.video_url ? (
                            // Show video player when this sermon is playing
                            <div className="w-full h-full">
                              <YouTubeEmbed 
                                videoUrl={sermon.video_url} 
                                title={sermon.title}
                                className="w-full h-full"
                              />
                            </div>
                          ) : (
                            // Show thumbnail with play button
                            <div className="relative w-full h-full">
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
                                {sermon.series?.name} #{sermon.series_order || index + 1}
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
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6">
                        <div className="flex items-center mb-2">
                          <Tag className="h-4 w-4 text-primary-600 mr-2" />
                          <span className="text-primary-600 font-medium text-sm">
                            {sermon.series?.name || 'Sermon Series'}
                          </span>
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors duration-200">
                          {sermon.title}
                        </h3>
                        
                        {sermon.description && (
                          <p className="text-secondary-600 mb-4 leading-relaxed">
                            {sermon.description}
                          </p>
                        )}

                        <div className="flex items-center justify-between text-secondary-500 mb-4">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            <span className="font-medium">{sermon.speaker}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>
                              {new Date(sermon.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          {sermon.video_url ? (
                            <>
                              <button
                                onClick={() => setPlayingVideoId(playingVideoId === sermon.id ? null : sermon.id)}
                                className="btn-primary inline-flex items-center"
                              >
                                <Play className="h-4 w-4 mr-2" />
                                {playingVideoId === sermon.id ? 'Hide Video' : 'Play Video'}
                              </button>
                              <a
                                href={sermon.video_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline inline-flex items-center"
                              >
                                <Youtube className="h-4 w-4 mr-2" />
                                Watch on YouTube
                              </a>
                            </>
                          ) : (
                            <button className="btn-primary inline-flex items-center" disabled>
                              <Play className="h-4 w-4 mr-2" />
                              Video Coming Soon
                            </button>
                          )}
                        </div>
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
                <p className="text-secondary-600 text-lg">No sermons found in this series.</p>
                <p className="text-secondary-500 text-sm mt-2">Sermons will be added soon.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SermonSeries