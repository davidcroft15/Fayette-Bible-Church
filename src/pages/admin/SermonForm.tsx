import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const SermonForm: React.FC = () => {
  const { seriesId, sermonId } = useParams()
  const navigate = useNavigate()
  const isEdit = !!sermonId

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [seriesName, setSeriesName] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    speaker: 'Pastor Steven Brondyke',
    date: '',
    description: '',
    video_url: '',
    series_order: 1
  })

  useEffect(() => {
    fetchSeriesInfo()
    if (isEdit) {
      fetchSermon()
    } else {
      getNextSeriesOrder()
    }
  }, [sermonId])

  const fetchSeriesInfo = async () => {
    try {
      const { data, error } = await supabase
        .from('sermon_series')
        .select('name')
        .eq('id', seriesId)
        .single()

      if (error) throw error
      setSeriesName(data.name)
    } catch (error: any) {
      setError('Error loading series: ' + error.message)
    }
  }

  const getNextSeriesOrder = async () => {
    try {
      const { data, error } = await supabase
        .from('sermons')
        .select('series_order')
        .eq('series_id', seriesId)
        .order('series_order', { ascending: false })
        .limit(1)

      if (error) throw error
      
      const nextOrder = data && data.length > 0 ? data[0].series_order + 1 : 1
      setFormData(prev => ({ ...prev, series_order: nextOrder }))
    } catch (error) {
      console.error('Error getting next order:', error)
    }
  }

  const fetchSermon = async () => {
    try {
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .eq('id', sermonId)
        .single()

      if (error) throw error
      if (data) {
        setFormData({
          title: data.title,
          speaker: data.speaker,
          date: data.date,
          description: data.description || '',
          video_url: data.video_url || '',
          series_order: data.series_order
        })
      }
    } catch (error: any) {
      setError('Error loading sermon: ' + error.message)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const sermonData = {
        ...formData,
        series_id: seriesId
      }

      if (isEdit) {
        const { error } = await supabase
          .from('sermons')
          .update(sermonData)
          .eq('id', sermonId)

        if (error) throw error
        alert('Sermon updated successfully!')
      } else {
        const { error } = await supabase
          .from('sermons')
          .insert([sermonData])

        if (error) throw error
        alert('Sermon created successfully!')
      }
      
      navigate(`/admin/sermons/series/${seriesId}/sermons`)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center space-x-4">
            <Link 
              to={`/admin/sermons/series/${seriesId}/sermons`} 
              className="text-secondary-600 hover:text-primary-600"
            >
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">
                {isEdit ? 'Edit Sermon' : 'New Sermon'}
              </h1>
              <p className="text-sm text-secondary-600">
                {seriesName}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white rounded-xl shadow-sm p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Sermon Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., YHWH #1, The Life of the Church - Part 3"
                />
              </div>

              {/* Speaker */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Speaker *
                </label>
                <input
                  type="text"
                  value={formData.speaker}
                  onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Pastor Steven Brondyke"
                />
              </div>

              {/* Date and Order */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Sermon Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Series Order *
                  </label>
                  <input
                    type="number"
                    value={formData.series_order}
                    onChange={(e) => setFormData({ ...formData, series_order: parseInt(e.target.value) })}
                    required
                    min="1"
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="1"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Brief description of the sermon..."
                />
              </div>

              {/* Video URL */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  YouTube Video URL
                </label>
                <input
                  type="url"
                  value={formData.video_url}
                  onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="https://www.youtube.com/watch?v=..."
                />
                <p className="text-sm text-secondary-500 mt-2">
                  Paste the full YouTube URL (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ)
                </p>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center space-x-4 pt-6 border-t">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary inline-flex items-center disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? 'Saving...' : isEdit ? 'Update Sermon' : 'Create Sermon'}
                </button>
                <Link 
                  to={`/admin/sermons/series/${seriesId}/sermons`} 
                  className="btn-outline"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SermonForm

