import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ArrowLeft, Search, Calendar } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  image_url: string
  is_active: boolean
}

const EventsManagement: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (error) {
      console.error('Error fetching events:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return
    }

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setEvents(events.filter(e => e.id !== id))
      alert('Event deleted successfully')
    } catch (error: any) {
      alert('Error deleting event: ' + error.message)
    }
  }

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await (supabase
        .from('events')
        .update({ is_active: !currentStatus }) as any)
        .eq('id', id)

      if (error) throw error
      
      setEvents(events.map(e => e.id === id ? { ...e, is_active: !currentStatus } : e))
    } catch (error: any) {
      alert('Error updating event: ' + error.message)
    }
  }

  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'church': return 'bg-blue-100 text-blue-800'
      case 'school': return 'bg-purple-100 text-purple-800'
      case 'community': return 'bg-green-100 text-green-800'
      case 'special': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/admin/dashboard" className="text-secondary-600 hover:text-primary-600">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">Events Management</h1>
                <p className="text-sm text-secondary-600">Create and manage church events</p>
              </div>
            </div>
            <Link to="/admin/events/new" className="btn-primary inline-flex items-center">
              <Plus className="h-4 w-4 mr-2" />
              New Event
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Events List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-secondary-900">
                      {event.title}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      event.is_active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {event.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-secondary-600 mb-3">{event.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-secondary-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <span>•</span>
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Link
                    to={`/admin/events/${event.id}/edit`}
                    className="btn-outline text-sm inline-flex items-center"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                  <button
                    onClick={() => toggleActive(event.id, event.is_active)}
                    className="btn-outline text-sm"
                  >
                    {event.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDelete(event.id, event.title)}
                    className="btn-outline text-sm text-red-600 border-red-600 hover:bg-red-50 inline-flex items-center"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredEvents.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <Calendar className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">No events found</h3>
              <p className="text-secondary-600 mb-4">
                {searchTerm ? 'Try a different search term' : 'Get started by creating your first event'}
              </p>
              {!searchTerm && (
                <Link to="/admin/events/new" className="btn-primary inline-flex items-center">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EventsManagement
