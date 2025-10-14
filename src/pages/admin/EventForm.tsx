import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, Upload, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const EventForm: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id

  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: 'church',
    image_url: '',
    registration_required: false,
    registration_url: '',
    is_active: true,
    is_recurring: false,
    recurrence_pattern: 'weekly',
    recurrence_day_of_week: 0,
    recurrence_day_of_month: 1,
    recurrence_end_date: ''
  })

  useEffect(() => {
    if (isEdit) {
      fetchEvent()
    }
  }, [id])

  const fetchEvent = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', id!)
        .single()

      if (error) throw error
      if (data) {
        const eventData = data as any
        console.log('Fetched event data:', eventData) // Debug log
        
        // Handle date conversion more safely
        let formattedDate = ''
        if (eventData.date) {
          try {
            // Handle both string and Date objects
            const dateObj = typeof eventData.date === 'string' ? new Date(eventData.date) : eventData.date
            formattedDate = dateObj.toISOString().split('T')[0]
          } catch (dateError) {
            console.error('Date conversion error:', dateError)
            formattedDate = eventData.date
          }
        }
        
        // Handle recurrence end date conversion
        let formattedEndDate = ''
        if (eventData.recurrence_end_date) {
          try {
            const endDateObj = typeof eventData.recurrence_end_date === 'string' ? new Date(eventData.recurrence_end_date) : eventData.recurrence_end_date
            formattedEndDate = endDateObj.toISOString().split('T')[0]
          } catch (dateError) {
            console.error('End date conversion error:', dateError)
            formattedEndDate = eventData.recurrence_end_date
          }
        }
        
        const newFormData = {
          title: eventData.title || '',
          description: eventData.description || '',
          date: formattedDate,
          time: eventData.time || '',
          location: eventData.location || '',
          category: eventData.category || 'church',
          image_url: eventData.image_url || '',
          registration_required: eventData.registration_required || false,
          registration_url: eventData.registration_url || '',
          is_active: eventData.is_active !== undefined ? eventData.is_active : true,
          is_recurring: eventData.is_recurring || false,
          recurrence_pattern: eventData.recurrence_pattern || 'weekly',
          recurrence_day_of_week: eventData.recurrence_day_of_week ?? 0,
          recurrence_day_of_month: eventData.recurrence_day_of_month ?? 1,
          recurrence_end_date: formattedEndDate
        }
        
        console.log('Setting form data:', newFormData) // Debug log
        setFormData(newFormData)
      }
    } catch (error: any) {
      console.error('Error fetching event:', error)
      setError('Error loading event: ' + error.message)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `event-images/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('sermon-series-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('sermon-series-images')
        .getPublicUrl(filePath)

      setFormData({ ...formData, image_url: publicUrl })
    } catch (error: any) {
      setError('Error uploading image: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Prepare data for submission, handling empty strings for optional date fields
      const submitData = {
        title: formData.title,
        description: formData.description,
        date: formData.date, // Already in YYYY-MM-DD format from input
        time: formData.time,
        location: formData.location,
        category: formData.category,
        image_url: formData.image_url || null,
        registration_required: formData.registration_required,
        registration_url: formData.registration_url || null,
        is_active: formData.is_active,
        is_recurring: formData.is_recurring,
        recurrence_pattern: formData.is_recurring ? formData.recurrence_pattern : null,
        recurrence_day_of_week: formData.is_recurring && formData.recurrence_pattern === 'weekly' ? formData.recurrence_day_of_week : null,
        recurrence_day_of_month: formData.is_recurring && formData.recurrence_pattern === 'monthly' ? formData.recurrence_day_of_month : null,
        recurrence_end_date: formData.recurrence_end_date || null
      }
      
      console.log('Submitting event data:', submitData) // Debug log

      if (isEdit) {
        const { error } = await (supabase as any)
          .from('events')
          .update(submitData)
          .eq('id', id)

        if (error) throw error
        alert('Event updated successfully!')
      } else {
        const { error } = await (supabase as any)
          .from('events')
          .insert([submitData])

        if (error) throw error
        alert('Event created successfully!')
      }
      
      navigate('/admin/events')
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
            <Link to="/admin/events" className="text-secondary-600 hover:text-primary-600">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">
                {isEdit ? 'Edit Event' : 'New Event'}
              </h1>
              <p className="text-sm text-secondary-600">
                {isEdit ? 'Update event information' : 'Create a new church event'}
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
              {/* Event Title */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Event Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., Wednesday Night Bible Study"
                />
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
                  placeholder="Brief description of the event..."
                />
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => {
                      console.log('Date input changed:', e.target.value) // Debug log
                      setFormData({ ...formData, date: e.target.value })
                    }}
                    required
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                  <p className="text-xs text-secondary-500 mt-1">
                    Current value: {formData.date || 'No date selected'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="e.g., 7:00 PM"
                  />
                </div>
              </div>

              {/* Location and Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="e.g., Fellowship Hall"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="worship">Worship</option>
                    <option value="church">Church</option>
                    <option value="school">School</option>
                    <option value="community">Community</option>
                    <option value="special">Special</option>
                  </select>
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Event Image (Optional)
                </label>
                {formData.image_url && (
                  <div className="mb-4">
                    <img
                      src={formData.image_url}
                      alt="Event preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="flex items-center space-x-4">
                  <label className="btn-secondary cursor-pointer inline-flex items-center">
                    <Upload className="h-4 w-4 mr-2" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                  {formData.image_url && (
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, image_url: '' })}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
              </div>

              {/* Registration */}
              <div>
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="registration_required"
                    checked={formData.registration_required}
                    onChange={(e) => setFormData({ ...formData, registration_required: e.target.checked })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded"
                  />
                  <label htmlFor="registration_required" className="ml-2 block text-sm text-secondary-700">
                    Registration Required
                  </label>
                </div>
                {formData.registration_required && (
                  <input
                    type="url"
                    value={formData.registration_url}
                    onChange={(e) => setFormData({ ...formData, registration_url: e.target.value })}
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Registration URL (optional)"
                  />
                )}
              </div>

              {/* Recurring Event */}
              <div className="border-t pt-6">
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="is_recurring"
                    checked={formData.is_recurring}
                    onChange={(e) => setFormData({ ...formData, is_recurring: e.target.checked })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded"
                  />
                  <label htmlFor="is_recurring" className="ml-2 block text-sm font-medium text-secondary-700">
                    Recurring Event
                  </label>
                </div>

                {formData.is_recurring && (
                  <div className="ml-6 space-y-4 bg-secondary-50 p-4 rounded-lg">
                    <p className="text-sm text-secondary-600 mb-4">
                      This event will automatically show the next upcoming date based on the recurrence pattern.
                    </p>
                    
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Recurrence Pattern *
                      </label>
                      <select
                        value={formData.recurrence_pattern}
                        onChange={(e) => setFormData({ ...formData, recurrence_pattern: e.target.value })}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>

                    {formData.recurrence_pattern === 'weekly' && (
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Day of Week *
                        </label>
                        <select
                          value={formData.recurrence_day_of_week}
                          onChange={(e) => setFormData({ ...formData, recurrence_day_of_week: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        >
                          <option value="0">Sunday</option>
                          <option value="1">Monday</option>
                          <option value="2">Tuesday</option>
                          <option value="3">Wednesday</option>
                          <option value="4">Thursday</option>
                          <option value="5">Friday</option>
                          <option value="6">Saturday</option>
                        </select>
                      </div>
                    )}

                    {formData.recurrence_pattern === 'monthly' && (
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Day of Month *
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="31"
                          value={formData.recurrence_day_of_month}
                          onChange={(e) => setFormData({ ...formData, recurrence_day_of_month: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="1-31"
                        />
                        <p className="text-xs text-secondary-500 mt-1">Enter a day between 1 and 31</p>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        End Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={formData.recurrence_end_date}
                        onChange={(e) => setFormData({ ...formData, recurrence_end_date: e.target.value })}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <p className="text-xs text-secondary-500 mt-1">Leave empty for no end date</p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm text-blue-800">
                        <strong>Note:</strong> The "Date" field above will be used as the starting reference point. 
                        The system will automatically calculate and display the next upcoming occurrence.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Status */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded"
                />
                <label htmlFor="is_active" className="ml-2 block text-sm text-secondary-700">
                  Active (visible on website)
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center space-x-4 pt-6 border-t">
                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="btn-primary inline-flex items-center disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
                </button>
                <Link to="/admin/events" className="btn-outline">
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

export default EventForm

