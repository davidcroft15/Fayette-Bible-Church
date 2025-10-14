import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, ExternalLink } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { getNextOccurrence } from '../utils/recurringEvents'

const Events: React.FC = () => {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    console.log('Starting to fetch events...')
    try {
      // First try with is_active filter
      let { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_active', true)
        .order('date', { ascending: true })

      console.log('Supabase response with is_active filter:', { data, error })

      // If no events found with is_active filter, try without it
      if (!error && (!data || data.length === 0)) {
        console.log('No active events found, trying without is_active filter...')
        const { data: allData, error: allError } = await supabase
          .from('events')
          .select('*')
          .order('date', { ascending: true })
        
        console.log('Supabase response without filter:', { data: allData, error: allError })
        
        if (!allError && allData && allData.length > 0) {
          console.log('Found events without is_active filter:', allData)
          // Filter out events that are explicitly inactive
          const activeEvents = allData.filter((event: any) => event.is_active !== false)
          console.log('Filtered active events:', activeEvents)
          setEvents(activeEvents)
          setLoading(false)
          return
        }
      }

      if (error) {
        console.error('Supabase error:', error)
        setError(error.message)
        setLoading(false)
        return
      }

      if (data && data.length > 0) {
        console.log('Events found:', data)
        setEvents(data)
      } else {
        console.log('No events found in database')
        setError('No events found')
      }
    } catch (err: any) {
      console.error('Fetch error:', err)
      setError(err.message || 'Failed to load events')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'church':
      case 'worship':
        return 'bg-primary-100 text-primary-800'
      case 'school':
        return 'bg-accent-100 text-accent-800'
      case 'community':
        return 'bg-secondary-100 text-secondary-800'
      case 'special':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
            }}
          />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Events</h1>
            <p className="text-xl md:text-2xl mb-8">
              Join us for worship, fellowship, and community events throughout the year.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Mark your calendar and join us for these special events
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="ml-4 text-secondary-600">Loading events...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
                <p className="text-red-800 font-semibold mb-2">Error Loading Events</p>
                <p className="text-red-600">{error}</p>
                <p className="text-sm text-red-500 mt-4">Check the browser console for more details</p>
              </div>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-secondary-600 mb-4">No upcoming events at this time.</p>
              <p className="text-secondary-500">Check back soon for new events!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {events.map((event) => {
                const imageUrl = event.image_url || 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card overflow-hidden group"
                  >
                    <div className="relative">
                      <img
                        src={imageUrl}
                        alt={event.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
                        }}
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                          {event.category ? event.category.charAt(0).toUpperCase() + event.category.slice(1) : 'Event'}
                        </span>
                      </div>
                      {event.registration_required && (
                        <div className="absolute top-4 right-4 bg-accent-500 text-white px-2 py-1 rounded text-sm">
                          Registration Required
                        </div>
                      )}
                    </div>
                    <div className="card-body">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors duration-200">
                        {event.title}
                      </h3>
                      {event.description && (
                        <p className="text-secondary-600 mb-4 line-clamp-3">{event.description}</p>
                      )}
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-secondary-500">
                          <Calendar className="h-4 w-4 mr-2" />
                          {(() => {
                            const displayDate = event.is_recurring 
                              ? getNextOccurrence(event)
                              : new Date(event.date)
                            return displayDate.toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })
                          })()}
                        </div>
                        <div className="flex items-center text-sm text-secondary-500">
                          <Clock className="h-4 w-4 mr-2" />
                          {event.time}
                        </div>
                        <div className="flex items-center text-sm text-secondary-500">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                      </div>

                      {event.registration_required && event.registration_url ? (
                        <a
                          href={event.registration_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full inline-flex items-center justify-center group"
                        >
                          Register Now
                          <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                        </a>
                      ) : (
                        <button className="btn-secondary w-full">
                          <Users className="h-4 w-4 mr-2" />
                          Join Us
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Connected
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Don't miss out on our upcoming events. Follow us on social media or subscribe to our newsletter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn-primary bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-4"
              >
                Get Notifications
              </a>
              <a
                href="/about"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Events
