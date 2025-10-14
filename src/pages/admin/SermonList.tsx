import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ArrowLeft, Video } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Sermon {
  id: string
  title: string
  speaker: string
  date: string
  description: string
  video_url: string
  series_order: number
}

const SermonList: React.FC = () => {
  const { seriesId } = useParams()
  const [sermons, setSermons] = useState<Sermon[]>([])
  const [seriesName, setSeriesName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSermons()
    fetchSeriesInfo()
  }, [seriesId])

  const fetchSeriesInfo = async () => {
    try {
      const { data, error } = await supabase
        .from('sermon_series')
        .select('name')
        .eq('id', seriesId)
        .single()

      if (error) throw error
      setSeriesName(data.name)
    } catch (error) {
      console.error('Error fetching series info:', error)
    }
  }

  const fetchSermons = async () => {
    try {
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .eq('series_id', seriesId)
        .order('series_order', { ascending: true })

      if (error) throw error
      setSermons(data || [])
    } catch (error) {
      console.error('Error fetching sermons:', error)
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
        .from('sermons')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setSermons(sermons.filter(s => s.id !== id))
      alert('Sermon deleted successfully')
    } catch (error: any) {
      alert('Error deleting sermon: ' + error.message)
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
              <Link to="/admin/sermons" className="text-secondary-600 hover:text-primary-600">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">{seriesName}</h1>
                <p className="text-sm text-secondary-600">Manage sermons in this series</p>
              </div>
            </div>
            <Link 
              to={`/admin/sermons/series/${seriesId}/sermon/new`} 
              className="btn-primary inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Sermon
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="space-y-4">
          {sermons.map((sermon, index) => (
            <motion.div
              key={sermon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm font-medium">
                      #{sermon.series_order}
                    </span>
                    <h3 className="text-xl font-semibold text-secondary-900">
                      {sermon.title}
                    </h3>
                  </div>
                  <p className="text-secondary-600 mb-2">{sermon.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-secondary-500">
                    <span>{sermon.speaker}</span>
                    <span>•</span>
                    <span>{new Date(sermon.date).toLocaleDateString()}</span>
                    {sermon.video_url && (
                      <>
                        <span>•</span>
                        <a 
                          href={sermon.video_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700 inline-flex items-center"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          View Video
                        </a>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Link
                    to={`/admin/sermons/series/${seriesId}/sermon/${sermon.id}/edit`}
                    className="btn-outline text-sm inline-flex items-center"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(sermon.id, sermon.title)}
                    className="btn-outline text-sm text-red-600 border-red-600 hover:bg-red-50 inline-flex items-center"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {sermons.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <Video className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">No sermons yet</h3>
              <p className="text-secondary-600 mb-4">
                Add your first sermon to this series
              </p>
              <Link 
                to={`/admin/sermons/series/${seriesId}/sermon/new`} 
                className="btn-primary inline-flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Sermon
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SermonList

