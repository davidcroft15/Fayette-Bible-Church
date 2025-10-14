import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, AlertCircle, CheckCircle, Home as HomeIcon } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const HomeEditor: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<'hero' | 'mission' | 'cards' | 'cta'>('hero')

  // State for all sections
  const [hero, setHero] = useState({ id: '', main_title: '', subtitle: '', background_image_url: '' })
  const [mission, setMission] = useState({ id: '', section_title: 'Our Mission', mission_text: '' })
  const [pillars, setPillars] = useState<any[]>([])
  const [welcomeCards, setWelcomeCards] = useState<any[]>([])
  const [cta, setCta] = useState({ id: '', title: '', description: '', primary_button_text: '', primary_button_url: '', secondary_button_text: '', secondary_button_url: '' })

  useEffect(() => {
    fetchAllContent()
  }, [])

  const fetchAllContent = async () => {
    try {
      // Fetch hero
      const { data: heroData } = await supabase
        .from('home_hero')
        .select('*')
        .eq('is_active', true)
        .single()
      
      if (heroData) setHero(heroData)

      // Fetch mission
      const { data: missionData } = await supabase
        .from('home_mission')
        .select('*')
        .eq('is_active', true)
        .single()
      
      if (missionData) setMission(missionData)

      // Fetch mission pillars
      const { data: pillarsData } = await supabase
        .from('home_mission_pillars')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (pillarsData) setPillars(pillarsData)

      // Fetch welcome cards
      const { data: cardsData } = await supabase
        .from('home_welcome_cards')
        .select('*')
        .eq('is_active', true)
        .order('order_index')
      
      if (cardsData) setWelcomeCards(cardsData)

      // Fetch CTA
      const { data: ctaData } = await supabase
        .from('home_cta')
        .select('*')
        .eq('is_active', true)
        .single()
      
      if (ctaData) setCta(ctaData)

    } catch (error: any) {
      setError('Error loading content: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const saveHero = async () => {
    const { error } = await (supabase
      .from('home_hero')
      .update({
        main_title: hero.main_title,
        subtitle: hero.subtitle,
        background_image_url: hero.background_image_url
      }) as any)
      .eq('id', hero.id)

    if (error) throw error
  }

  const saveMission = async () => {
    const { error: missionError } = await (supabase
      .from('home_mission')
      .update({
        section_title: mission.section_title,
        mission_text: mission.mission_text
      }) as any)
      .eq('id', mission.id)

    if (missionError) throw missionError

    for (const pillar of pillars) {
      const { error: pillarError } = await (supabase
        .from('home_mission_pillars')
        .update({
          title: pillar.title,
          description: pillar.description,
          icon: pillar.icon,
          color_scheme: pillar.color_scheme
        }) as any)
        .eq('id', pillar.id)

      if (pillarError) throw pillarError
    }
  }

  const saveWelcomeCards = async () => {
    for (const card of welcomeCards) {
      const { error } = await (supabase
        .from('home_welcome_cards')
        .update({
          title: card.title,
          description: card.description,
          link_url: card.link_url,
          link_text: card.link_text,
          icon: card.icon,
          color_scheme: card.color_scheme
        }) as any)
        .eq('id', card.id)

      if (error) throw error
    }
  }

  const saveCta = async () => {
    const { error } = await (supabase
      .from('home_cta')
      .update({
        title: cta.title,
        description: cta.description,
        primary_button_text: cta.primary_button_text,
        primary_button_url: cta.primary_button_url,
        secondary_button_text: cta.secondary_button_text,
        secondary_button_url: cta.secondary_button_url
      }) as any)
      .eq('id', cta.id)

    if (error) throw error
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    try {
      switch (activeTab) {
        case 'hero':
          await saveHero()
          break
        case 'mission':
          await saveMission()
          break
        case 'cards':
          await saveWelcomeCards()
          break
        case 'cta':
          await saveCta()
          break
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error: any) {
      setError('Error saving: ' + error.message)
    } finally {
      setSaving(false)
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
    { key: 'hero' as const, label: 'Hero Section' },
    { key: 'mission' as const, label: 'Mission' },
    { key: 'cards' as const, label: 'Welcome Cards' },
    { key: 'cta' as const, label: 'Call to Action' }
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
              <h1 className="text-2xl font-bold text-secondary-900 flex items-center">
                <HomeIcon className="h-6 w-6 mr-2 text-primary-600" />
                Home Page Content
              </h1>
              <p className="text-sm text-secondary-600">Edit the home page sections</p>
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
            <div className="flex border-b overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 min-w-[120px] px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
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
            {/* Hero Section Tab */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Hero Section</h2>
                  <p className="text-sm text-secondary-600 mb-6">
                    This is the first thing visitors see on your home page. Make it welcoming and clear.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Main Title</label>
                  <input
                    type="text"
                    value={hero.main_title}
                    onChange={(e) => setHero({...hero, main_title: e.target.value})}
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                    placeholder="Fayette Bible Church"
                  />
                  <p className="text-xs text-secondary-500 mt-1">The main church name displayed prominently</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Subtitle</label>
                  <textarea
                    value={hero.subtitle}
                    onChange={(e) => setHero({...hero, subtitle: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                    placeholder="A community of believers..."
                  />
                  <p className="text-xs text-secondary-500 mt-1">A welcoming message under the title</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Background Image URL</label>
                  <input
                    type="text"
                    value={hero.background_image_url}
                    onChange={(e) => setHero({...hero, background_image_url: e.target.value})}
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                    placeholder="/images/bible-cross-background.jpg"
                  />
                  <p className="text-xs text-secondary-500 mt-1">Path to the hero background image</p>
                </div>
              </div>
            )}

            {/* Mission Section Tab */}
            {activeTab === 'mission' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Mission Section</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">Section Title</label>
                      <input
                        type="text"
                        value={mission.section_title}
                        onChange={(e) => setMission({...mission, section_title: e.target.value})}
                        className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                        placeholder="Our Mission"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">Mission Statement</label>
                      <textarea
                        value={mission.mission_text}
                        onChange={(e) => setMission({...mission, mission_text: e.target.value})}
                        rows={4}
                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                        placeholder="To create a welcoming community..."
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-4">Mission Pillars</h3>
                  <p className="text-sm text-secondary-600 mb-4">
                    Three key values displayed as cards (typically: Faith, Community, Growth)
                  </p>
                  <div className="space-y-4">
                    {pillars.map((pillar, index) => (
                      <div key={pillar.id} className="border border-secondary-200 rounded-lg p-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-secondary-700 mb-2">Title</label>
                            <input
                              type="text"
                              value={pillar.title}
                              onChange={(e) => {
                                const updated = [...pillars]
                                updated[index].title = e.target.value
                                setPillars(updated)
                              }}
                              className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                              placeholder="Faith"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-secondary-700 mb-2">Icon</label>
                            <select
                              value={pillar.icon}
                              onChange={(e) => {
                                const updated = [...pillars]
                                updated[index].icon = e.target.value
                                setPillars(updated)
                              }}
                              className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                            >
                              <option value="Heart">Heart</option>
                              <option value="Users">Users</option>
                              <option value="BookOpen">Book</option>
                              <option value="Church">Church</option>
                              <option value="Star">Star</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">Description</label>
                          <textarea
                            value={pillar.description}
                            onChange={(e) => {
                              const updated = [...pillars]
                              updated[index].description = e.target.value
                              setPillars(updated)
                            }}
                            rows={2}
                            className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                            placeholder="Growing deeper in our relationship with God"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Welcome Cards Tab */}
            {activeTab === 'cards' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Welcome Cards</h2>
                  <p className="text-sm text-secondary-600 mb-6">
                    Three featured cards that link to important sections (About, School, Ministries)
                  </p>
                </div>
                <div className="space-y-6">
                  {welcomeCards.map((card, index) => (
                    <div key={card.id} className="border border-secondary-200 rounded-lg p-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">Title</label>
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) => {
                              const updated = [...welcomeCards]
                              updated[index].title = e.target.value
                              setWelcomeCards(updated)
                            }}
                            className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="About Us"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">Icon</label>
                          <select
                            value={card.icon}
                            onChange={(e) => {
                              const updated = [...welcomeCards]
                              updated[index].icon = e.target.value
                              setWelcomeCards(updated)
                            }}
                            className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                          >
                            <option value="Church">Church</option>
                            <option value="School">School</option>
                            <option value="Users">Users</option>
                            <option value="Heart">Heart</option>
                            <option value="BookOpen">Book</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">Description</label>
                        <textarea
                          value={card.description}
                          onChange={(e) => {
                            const updated = [...welcomeCards]
                            updated[index].description = e.target.value
                            setWelcomeCards(updated)
                          }}
                          rows={2}
                          className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                          placeholder="Learn about our church..."
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">Link URL</label>
                          <input
                            type="text"
                            value={card.link_url}
                            onChange={(e) => {
                              const updated = [...welcomeCards]
                              updated[index].link_url = e.target.value
                              setWelcomeCards(updated)
                            }}
                            className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="/about"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">Button Text</label>
                          <input
                            type="text"
                            value={card.link_text}
                            onChange={(e) => {
                              const updated = [...welcomeCards]
                              updated[index].link_text = e.target.value
                              setWelcomeCards(updated)
                            }}
                            className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                            placeholder="Learn More"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Section Tab */}
            {activeTab === 'cta' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-secondary-900 mb-6">Call to Action</h2>
                  <p className="text-sm text-secondary-600 mb-6">
                    The final section encouraging visitors to take action
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={cta.title}
                    onChange={(e) => setCta({...cta, title: e.target.value})}
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                    placeholder="Ready to Join Us?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Description</label>
                  <textarea
                    value={cta.description}
                    onChange={(e) => setCta({...cta, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg"
                    placeholder="We'd love to welcome you..."
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Primary Button Text</label>
                    <input
                      type="text"
                      value={cta.primary_button_text}
                      onChange={(e) => setCta({...cta, primary_button_text: e.target.value})}
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                      placeholder="Plan Your Visit"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Primary Button URL</label>
                    <input
                      type="text"
                      value={cta.primary_button_url}
                      onChange={(e) => setCta({...cta, primary_button_url: e.target.value})}
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                      placeholder="/contact"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Secondary Button Text (Optional)</label>
                    <input
                      type="text"
                      value={cta.secondary_button_text || ''}
                      onChange={(e) => setCta({...cta, secondary_button_text: e.target.value})}
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                      placeholder="View Events"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Secondary Button URL (Optional)</label>
                    <input
                      type="text"
                      value={cta.secondary_button_url || ''}
                      onChange={(e) => setCta({...cta, secondary_button_url: e.target.value})}
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg"
                      placeholder="/events"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <p className="text-sm text-secondary-600">
                Changes will be visible on the home page immediately after saving.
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

export default HomeEditor

