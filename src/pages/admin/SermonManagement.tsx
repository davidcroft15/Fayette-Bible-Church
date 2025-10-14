import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Video, ArrowLeft, Search } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface SermonSeries {
  id: string
  name: string
  description: string
  image_url: string
  speaker: string
  start_date: string
  is_active: boolean
}

const SermonManagement: React.FC = () => {
  const [series, setSeries] = useState<SermonSeries[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchSeries()
  }, [])

  const fetchSeries = async () => {
    try {
      const { data, error } = await supabase
        .from('sermon_series')
        .select('*')
        .order('start_date', { ascending: false })

      if (error) throw error
      setSeries(data || [])
    } catch (error) {
      console.error('Error fetching series:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"? This will also delete all sermons in this series.`)) {
      return
    }

    try {
      const { error } = await supabase
        .from('sermon_series')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setSeries(series.filter(s => s.id !== id))
      alert('Series deleted successfully')
    } catch (error: any) {
      alert('Error deleting series: ' + error.message)
    }
  }

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('sermon_series')
        .update({ is_active: !currentStatus })
        .eq('id', id)

      if (error) throw error
      
      setSeries(series.map(s => s.id === id ? { ...s, is_active: !currentStatus } : s))
    } catch (error: any) {
      alert('Error updating series: ' + error.message)
    }
  }

  const filteredSeries = series.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.speaker.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
                <h1 className="text-2xl font-bold text-secondary-900">Sermon Management</h1>
                <p className="text-sm text-secondary-600">Manage sermon series and individual sermons</p>
              </div>
            </div>
            <Link to="/admin/sermons/series/new" className="btn-primary inline-flex items-center">
              <Plus className="h-4 w-4 mr-2" />
              New Series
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
              placeholder="Search sermon series..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Series List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredSeries.map((sermonSeries, index) => (
            <motion.div
              key={sermonSeries.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-64 h-48 md:h-auto">
                  <img
                    src={sermonSeries.image_url || '/api/placeholder/400/225'}
                    alt={sermonSeries.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-secondary-900">
                          {sermonSeries.name}
                        </h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          sermonSeries.is_active 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {sermonSeries.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-secondary-600 mb-2">{sermonSeries.description}</p>
                      <p className="text-sm text-secondary-500">
                        Speaker: {sermonSeries.speaker} • Started: {new Date(sermonSeries.start_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/admin/sermons/series/${sermonSeries.id}/sermons`}
                      className="btn-secondary text-sm inline-flex items-center"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Manage Sermons
                    </Link>
                    <Link
                      to={`/admin/sermons/series/${sermonSeries.id}/edit`}
                      className="btn-outline text-sm inline-flex items-center"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Series
                    </Link>
                    <button
                      onClick={() => toggleActive(sermonSeries.id, sermonSeries.is_active)}
                      className="btn-outline text-sm"
                    >
                      {sermonSeries.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDelete(sermonSeries.id, sermonSeries.name)}
                      className="btn-outline text-sm text-red-600 border-red-600 hover:bg-red-50 inline-flex items-center"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredSeries.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <Video className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">No sermon series found</h3>
              <p className="text-secondary-600 mb-4">
                {searchTerm ? 'Try a different search term' : 'Get started by creating your first sermon series'}
              </p>
              {!searchTerm && (
                <Link to="/admin/sermons/series/new" className="btn-primary inline-flex items-center">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Sermon Series
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SermonManagement

