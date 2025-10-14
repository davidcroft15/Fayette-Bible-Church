import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, AlertCircle, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface ContentSection {
  id: string
  section_key: string
  title: string
  content: string
  order_index: number
}

interface ListItem {
  id: string
  title: string
  description: string
  icon: string
  order_index: number
}

interface Belief {
  id: string
  title: string
  description: string
  verses: string
  order_index: number
}

const AboutContentEditor: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<'story' | 'values' | 'mission' | 'beliefs'>('story')

  const [story, setStory] = useState('')
  const [values, setValues] = useState<ListItem[]>([])
  const [mission, setMission] = useState<ListItem[]>([])
  const [beliefs, setBeliefs] = useState<Belief[]>([])

  useEffect(() => {
    fetchAllContent()
  }, [])

  const fetchAllContent = async () => {
    try {
      // Fetch story
      const { data: storyData } = await supabase
        .from('about_sections')
        .select('*')
        .eq('section_key', 'our_story')
        .single()
      
      if (storyData) setStory(storyData.content)

      // Fetch values
      const { data: valuesData } = await supabase
        .from('about_values')
        .select('*')
        .order('order_index')
      
      if (valuesData) setValues(valuesData)

      // Fetch mission
      const { data: missionData } = await supabase
        .from('about_mission')
        .select('*')
        .order('order_index')
      
      if (missionData) setMission(missionData)

      // Fetch beliefs
      const { data: beliefsData } = await supabase
        .from('about_beliefs')
        .select('*')
        .order('order_index')
      
      if (beliefsData) setBeliefs(beliefsData)

    } catch (error: any) {
      setError('Error loading content: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const saveStory = async () => {
    setSaving(true)
    setError('')
    try {
      const { error } = await (supabase
        .from('about_sections')
        .update({ content: story }) as any)
        .eq('section_key', 'our_story')

      if (error) throw error
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const saveValues = async () => {
    setSaving(true)
    setError('')
    try {
      for (const value of values) {
        const { error } = await (supabase
          .from('about_values')
          .update({
            title: value.title,
            description: value.description,
            icon: value.icon
          }) as any)
          .eq('id', value.id)

        if (error) throw error
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const saveMission = async () => {
    setSaving(true)
    setError('')
    try {
      for (const item of mission) {
        const { error } = await (supabase
          .from('about_mission')
          .update({
            title: item.title,
            description: item.description,
            icon: item.icon
          }) as any)
          .eq('id', item.id)

        if (error) throw error
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const saveBeliefs = async () => {
    setSaving(true)
    setError('')
    try {
      for (const belief of beliefs) {
        const { error } = await (supabase
          .from('about_beliefs')
          .update({
            title: belief.title,
            description: belief.description,
            verses: belief.verses
          }) as any)
          .eq('id', belief.id)

        if (error) throw error
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleSave = () => {
    switch (activeTab) {
      case 'story':
        saveStory()
        break
      case 'values':
        saveValues()
        break
      case 'mission':
        saveMission()
        break
      case 'beliefs':
        saveBeliefs()
        break
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const tabs = [
    { key: 'story' as const, label: 'Our Story', count: 1 },
    { key: 'values' as const, label: 'Our Values', count: values.length },
    { key: 'mission' as const, label: 'Our Mission', count: mission.length },
    { key: 'beliefs' as const, label: 'Our Beliefs', count: beliefs.length }
  ]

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
              <h1 className="text-2xl font-bold text-secondary-900">About Page Content</h1>
              <p className="text-sm text-secondary-600">Edit all content on the About page</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="max-w-6xl mx-auto">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-green-800 text-sm">Content saved successfully!</p>
            </div>
          )}

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
            <div className="flex border-b">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                      : 'text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-secondary-100">
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            {/* Our Story Tab */}
            {activeTab === 'story' && (
              <div>
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Our Story</h2>
                <textarea
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter the church story..."
                />
              </div>
            )}

            {/* Values Tab */}
            {activeTab === 'values' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Our Values</h2>
                {values.map((value, index) => (
                  <div key={value.id} className="border border-secondary-200 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <input
                        type="text"
                        value={value.title}
                        onChange={(e) => {
                          const updated = [...values]
                          updated[index].title = e.target.value
                          setValues(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Title"
                      />
                      <select
                        value={value.icon}
                        onChange={(e) => {
                          const updated = [...values]
                          updated[index].icon = e.target.value
                          setValues(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                      >
                        <option value="Heart">Heart</option>
                        <option value="Users">Users</option>
                        <option value="BookOpen">Book Open</option>
                        <option value="Target">Target</option>
                        <option value="Cross">Cross</option>
                      </select>
                    </div>
                    <textarea
                      value={value.description}
                      onChange={(e) => {
                        const updated = [...values]
                        updated[index].description = e.target.value
                        setValues(updated)
                      }}
                      rows={3}
                      className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                      placeholder="Description"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Mission Tab */}
            {activeTab === 'mission' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Our Mission</h2>
                {mission.map((item, index) => (
                  <div key={item.id} className="border border-secondary-200 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...mission]
                          updated[index].title = e.target.value
                          setMission(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Title"
                      />
                      <select
                        value={item.icon}
                        onChange={(e) => {
                          const updated = [...mission]
                          updated[index].icon = e.target.value
                          setMission(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                      >
                        <option value="Cross">Cross</option>
                        <option value="Book">Book</option>
                        <option value="Heart">Heart</option>
                        <option value="Users">Users</option>
                        <option value="Target">Target</option>
                      </select>
                    </div>
                    <textarea
                      value={item.description}
                      onChange={(e) => {
                        const updated = [...mission]
                        updated[index].description = e.target.value
                        setMission(updated)
                      }}
                      rows={2}
                      className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                      placeholder="Description"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Beliefs Tab */}
            {activeTab === 'beliefs' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Our Beliefs</h2>
                <div className="mb-4 text-sm text-secondary-600">
                  Editing {beliefs.length} doctrinal statements
                </div>
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4">
                  {beliefs.map((belief, index) => (
                    <div key={belief.id} className="border border-secondary-200 rounded-lg p-6">
                      <input
                        type="text"
                        value={belief.title}
                        onChange={(e) => {
                          const updated = [...beliefs]
                          updated[index].title = e.target.value
                          setBeliefs(updated)
                        }}
                        className="w-full px-4 py-2 border border-secondary-300 rounded-lg mb-3 font-semibold"
                        placeholder="Belief Title"
                      />
                      <textarea
                        value={belief.description}
                        onChange={(e) => {
                          const updated = [...beliefs]
                          updated[index].description = e.target.value
                          setBeliefs(updated)
                        }}
                        rows={4}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg mb-3"
                        placeholder="Description"
                      />
                      <input
                        type="text"
                        value={belief.verses}
                        onChange={(e) => {
                          const updated = [...beliefs]
                          updated[index].verses = e.target.value
                          setBeliefs(updated)
                        }}
                        className="w-full px-4 py-2 border border-secondary-300 rounded-lg text-sm"
                        placeholder="Scripture verses"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <p className="text-sm text-secondary-600">
                Changes will be visible on the About page immediately after saving.
              </p>
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn-primary inline-flex items-center disabled:opacity-50"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutContentEditor

