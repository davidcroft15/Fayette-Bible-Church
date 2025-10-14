import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, AlertCircle, CheckCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Setting {
  id: string
  setting_key: string
  setting_value: string
  setting_type: string
  category: string
  label: string
  description: string
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('church_settings')
        .select('*')
        .order('category', { ascending: true })

      if (error) throw error
      setSettings(data || [])
    } catch (error: any) {
      setError('Error loading settings: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (key: string, value: string) => {
    setSettings(settings.map(s => 
      s.setting_key === key ? { ...s, setting_value: value } : s
    ))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess(false)

    try {
      // Update each setting
      for (const setting of settings) {
        const { error } = await (supabase
          .from('church_settings')
          .update({ setting_value: setting.setting_value }) as any)
          .eq('setting_key', setting.setting_key)

        if (error) throw error
      }

      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving settings: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const getSettingsByCategory = (category: string) => {
    return settings.filter(s => s.category === category)
  }

  const categories = [
    { key: 'general', label: 'General Information', icon: '🏛️' },
    { key: 'contact', label: 'Contact Information', icon: '📞' },
    { key: 'schedule', label: 'Service Schedule', icon: '📅' }
  ]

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
          <div className="flex items-center space-x-4">
            <Link to="/admin/dashboard" className="text-secondary-600 hover:text-primary-600">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">Church Settings</h1>
              <p className="text-sm text-secondary-600">Update church information and schedules</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-green-800 text-sm">Settings saved successfully!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIndex * 0.1 }}
                className="bg-white rounded-xl shadow-sm p-8"
              >
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6 flex items-center">
                  <span className="mr-3 text-3xl">{category.icon}</span>
                  {category.label}
                </h2>
                
                <div className="space-y-6">
                  {getSettingsByCategory(category.key).map((setting) => (
                    <div key={setting.id}>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        {setting.label}
                      </label>
                      {setting.description && (
                        <p className="text-xs text-secondary-500 mb-2">{setting.description}</p>
                      )}
                      {setting.setting_type === 'textarea' ? (
                        <textarea
                          value={setting.setting_value}
                          onChange={(e) => handleChange(setting.setting_key, e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                      ) : (
                        <input
                          type={setting.setting_type}
                          value={setting.setting_value}
                          onChange={(e) => handleChange(setting.setting_key, e.target.value)}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Save Button */}
            <div className="flex items-center justify-between bg-white rounded-xl shadow-sm p-6">
              <p className="text-sm text-secondary-600">
                Changes will be visible on the website immediately after saving.
              </p>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary inline-flex items-center disabled:opacity-50"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save All Settings'}
              </button>
            </div>
          </form>

          {/* About Page Editor Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">📖 About Page Content</h3>
            <p className="text-secondary-700 text-sm mb-4">
              Edit all content on the About page including Our Story, Our Values, Our Mission, Our Beliefs, and Leadership.
            </p>
            <Link
              to="/admin/settings/about"
              className="btn-primary inline-flex items-center"
            >
              Edit About Page Content
            </Link>
          </motion.div>

          {/* Help Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 bg-blue-50 rounded-xl p-6 border border-blue-200"
          >
            <h3 className="text-lg font-semibold text-blue-900 mb-2">💡 Need Help?</h3>
            <p className="text-blue-800 text-sm mb-4">
              These settings control the information displayed throughout your website:
            </p>
            <ul className="space-y-2 text-blue-800 text-sm">
              <li><strong>Contact Information:</strong> Appears on Contact page and Footer</li>
              <li><strong>Service Schedule:</strong> Displayed on Church Ministry page and Events</li>
              <li><strong>Church Name:</strong> Shown in page titles and headers</li>
            </ul>
            <p className="text-blue-800 text-sm mt-4">
              <strong>Note:</strong> After saving, it may take a few seconds for changes to appear on the live site.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Settings
