import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, AlertCircle, CheckCircle, Edit, Plus, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Program {
  id: string
  title: string
  time: string
  description: string
  icon: string
  order_index: number
}

interface ScheduleItem {
  id: string
  time: string
  title: string
  description: string
  current_topic: string
  location: string
  leader: string
  order_index: number
}

const MinistriesEditor: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<'church' | 'school' | 'youth_children'>('church')

  const [churchSchedule, setChurchSchedule] = useState<ScheduleItem[]>([])
  const [youthPrograms, setYouthPrograms] = useState<Program[]>([])
  const [childrenPrograms, setChildrenPrograms] = useState<Program[]>([])
  const [schoolPrograms, setSchoolPrograms] = useState<Program[]>([])
  const [schoolContent, setSchoolContent] = useState({
    description: '',
    mission: '',
    website: '',
    address: '',
    phone: ''
  })

  useEffect(() => {
    fetchAllContent()
  }, [])

  const fetchAllContent = async () => {
    try {
      // Fetch church schedule
      const { data: scheduleData } = await supabase
        .from('church_schedule')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (scheduleData) setChurchSchedule(scheduleData)

      // Fetch youth programs
      const { data: youthData } = await supabase
        .from('ministries_programs')
        .select('*')
        .eq('ministry_key', 'youth_children')
        .eq('category', 'youth')
        .eq('is_active', true)
        .order('order_index')
      
      if (youthData) setYouthPrograms(youthData)

      // Fetch children programs
      const { data: childrenData } = await supabase
        .from('ministries_programs')
        .select('*')
        .eq('ministry_key', 'youth_children')
        .eq('category', 'children')
        .eq('is_active', true)
        .order('order_index')
      
      if (childrenData) setChildrenPrograms(childrenData)

      // Fetch school programs
      const { data: schoolData } = await supabase
        .from('ministries_programs')
        .select('*')
        .eq('ministry_key', 'school')
        .eq('is_active', true)
        .order('order_index')
      
      if (schoolData) setSchoolPrograms(schoolData)

      // Fetch school content
      const { data: contentData } = await supabase
        .from('ministries_content')
        .select('*')
        .eq('ministry_key', 'school')
      
      if (contentData) {
        const content: any = {}
        contentData.forEach((item: any) => {
          content[item.section_key] = item.content
        })
        setSchoolContent({
          description: content.description || '',
          mission: content.mission || '',
          website: content.website || '',
          address: content.address || '',
          phone: content.phone || ''
        })
      }

    } catch (error: any) {
      setError('Error loading content: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const saveChurchSchedule = async () => {
    setSaving(true)
    setError('')
    try {
      for (const item of churchSchedule) {
        const { error } = await (supabase
          .from('church_schedule')
          .update({
            time: item.time,
            title: item.title,
            description: item.description,
            current_topic: item.current_topic,
            location: item.location,
            leader: item.leader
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

  const savePrograms = async (programs: Program[], ministryKey: string, category: string) => {
    setSaving(true)
    setError('')
    try {
      for (const program of programs) {
        const { error } = await (supabase
          .from('ministries_programs')
          .update({
            title: program.title,
            time: program.time,
            description: program.description,
            icon: program.icon
          }) as any)
          .eq('id', program.id)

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

  const saveSchoolContent = async () => {
    setSaving(true)
    setError('')
    try {
      for (const [key, value] of Object.entries(schoolContent)) {
        const { error } = await (supabase
          .from('ministries_content')
          .update({ content: value }) as any)
          .eq('ministry_key', 'school')
          .eq('section_key', key)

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
      case 'church':
        saveChurchSchedule()
        break
      case 'school':
        Promise.all([
          savePrograms(schoolPrograms, 'school', 'academic'),
          saveSchoolContent()
        ])
        break
      case 'youth_children':
        Promise.all([
          savePrograms(youthPrograms, 'youth_children', 'youth'),
          savePrograms(childrenPrograms, 'youth_children', 'children')
        ])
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
    { key: 'church' as const, label: 'Church Ministry' },
    { key: 'school' as const, label: 'School' },
    { key: 'youth_children' as const, label: 'Youth & Children' }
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
              <h1 className="text-2xl font-bold text-secondary-900">Ministries Content</h1>
              <p className="text-sm text-secondary-600">Edit all ministry pages content</p>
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
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            {/* Church Ministry Tab */}
            {activeTab === 'church' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Sunday Schedule</h2>
                {churchSchedule.map((item, index) => (
                  <div key={item.id} className="border border-secondary-200 rounded-lg p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={item.time}
                        onChange={(e) => {
                          const updated = [...churchSchedule]
                          updated[index].time = e.target.value
                          setChurchSchedule(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Time"
                      />
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...churchSchedule]
                          updated[index].title = e.target.value
                          setChurchSchedule(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Title"
                      />
                    </div>
                    <textarea
                      value={item.description}
                      onChange={(e) => {
                        const updated = [...churchSchedule]
                        updated[index].description = e.target.value
                        setChurchSchedule(updated)
                      }}
                      rows={2}
                      className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                      placeholder="Description"
                    />
                    <input
                      type="text"
                      value={item.current_topic}
                      onChange={(e) => {
                        const updated = [...churchSchedule]
                        updated[index].current_topic = e.target.value
                        setChurchSchedule(updated)
                      }}
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                      placeholder="Current Topic/Series"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={item.location}
                        onChange={(e) => {
                          const updated = [...churchSchedule]
                          updated[index].location = e.target.value
                          setChurchSchedule(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Location"
                      />
                      <input
                        type="text"
                        value={item.leader}
                        onChange={(e) => {
                          const updated = [...churchSchedule]
                          updated[index].leader = e.target.value
                          setChurchSchedule(updated)
                        }}
                        className="px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Leader"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* School Tab */}
            {activeTab === 'school' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">School Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">Description</label>
                      <textarea
                        value={schoolContent.description}
                        onChange={(e) => setSchoolContent({...schoolContent, description: e.target.value})}
                        rows={4}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">Mission Statement</label>
                      <textarea
                        value={schoolContent.mission}
                        onChange={(e) => setSchoolContent({...schoolContent, mission: e.target.value})}
                        rows={2}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">Website</label>
                        <input
                          type="url"
                          value={schoolContent.website}
                          onChange={(e) => setSchoolContent({...schoolContent, website: e.target.value})}
                          className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">Address</label>
                        <input
                          type="text"
                          value={schoolContent.address}
                          onChange={(e) => setSchoolContent({...schoolContent, address: e.target.value})}
                          className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={schoolContent.phone}
                          onChange={(e) => setSchoolContent({...schoolContent, phone: e.target.value})}
                          className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-4">Academic Programs</h3>
                  <div className="space-y-4">
                    {schoolPrograms.map((program, index) => (
                      <div key={program.id} className="border border-secondary-200 rounded-lg p-4">
                        <input
                          type="text"
                          value={program.title}
                          onChange={(e) => {
                            const updated = [...schoolPrograms]
                            updated[index].title = e.target.value
                            setSchoolPrograms(updated)
                          }}
                          className="w-full px-4 py-2 border border-secondary-300 rounded-lg mb-3"
                          placeholder="Program Title"
                        />
                        <textarea
                          value={program.description}
                          onChange={(e) => {
                            const updated = [...schoolPrograms]
                            updated[index].description = e.target.value
                            setSchoolPrograms(updated)
                          }}
                          rows={2}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                          placeholder="Description"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Youth & Children Tab */}
            {activeTab === 'youth_children' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Youth Programs</h2>
                  <div className="space-y-4">
                    {youthPrograms.map((program, index) => (
                      <div key={program.id} className="border border-secondary-200 rounded-lg p-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            value={program.title}
                            onChange={(e) => {
                              const updated = [...youthPrograms]
                              updated[index].title = e.target.value
                              setYouthPrograms(updated)
                            }}
                            className="px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="Program Title"
                          />
                          <input
                            type="text"
                            value={program.time}
                            onChange={(e) => {
                              const updated = [...youthPrograms]
                              updated[index].time = e.target.value
                              setYouthPrograms(updated)
                            }}
                            className="px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="Time"
                          />
                        </div>
                        <textarea
                          value={program.description}
                          onChange={(e) => {
                            const updated = [...youthPrograms]
                            updated[index].description = e.target.value
                            setYouthPrograms(updated)
                          }}
                          rows={2}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                          placeholder="Description"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Children's Programs</h2>
                  <div className="space-y-4">
                    {childrenPrograms.map((program, index) => (
                      <div key={program.id} className="border border-secondary-200 rounded-lg p-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            value={program.title}
                            onChange={(e) => {
                              const updated = [...childrenPrograms]
                              updated[index].title = e.target.value
                              setChildrenPrograms(updated)
                            }}
                            className="px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="Program Title"
                          />
                          <input
                            type="text"
                            value={program.time}
                            onChange={(e) => {
                              const updated = [...childrenPrograms]
                              updated[index].time = e.target.value
                              setChildrenPrograms(updated)
                            }}
                            className="px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="Time"
                          />
                        </div>
                        <textarea
                          value={program.description}
                          onChange={(e) => {
                            const updated = [...childrenPrograms]
                            updated[index].description = e.target.value
                            setChildrenPrograms(updated)
                          }}
                          rows={2}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                          placeholder="Description"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <p className="text-sm text-secondary-600">
                Changes will be visible on the ministry pages immediately after saving.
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

export default MinistriesEditor

