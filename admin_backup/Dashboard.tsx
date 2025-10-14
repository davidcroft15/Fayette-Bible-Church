import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Video, 
  Calendar, 
  Settings, 
  LogOut,
  Users,
  FileText,
  Plus
} from 'lucide-react'
import { supabase } from '../../lib/supabase'

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      navigate('/admin/login')
    } else {
      setUser(user)
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  const menuItems = [
    {
      title: 'Sermon Series',
      description: 'Manage sermon series and individual sermons',
      icon: Video,
      href: '/admin/sermons',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Events',
      description: 'Create and update church events',
      icon: Calendar,
      href: '/admin/events',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Church Info',
      description: 'Update schedules and contact information',
      icon: Settings,
      href: '/admin/settings',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Home Page',
      description: 'Edit home page hero, mission, and welcome cards',
      icon: LayoutDashboard,
      href: '/admin/home',
      color: 'from-pink-500 to-pink-600'
    },
    {
      title: 'Ministries',
      description: 'Edit Church, School, and Youth ministry pages',
      icon: FileText,
      href: '/admin/ministries',
      color: 'from-orange-500 to-orange-600'
    }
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
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <LayoutDashboard className="h-8 w-8 text-primary-600" />
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">Admin Dashboard</h1>
                <p className="text-sm text-secondary-600">Fayette Bible Church</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right mr-4">
                <p className="text-sm font-medium text-secondary-900">{user?.email}</p>
                <p className="text-xs text-secondary-500">Administrator</p>
              </div>
              <button
                onClick={handleLogout}
                className="btn-outline inline-flex items-center"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Welcome Back!</h2>
          <p className="text-secondary-600">Manage your church website content from here.</p>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={item.href}
                className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <div className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {item.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-xl shadow-sm p-6"
        >
          <h3 className="text-xl font-semibold text-secondary-900 mb-4">Quick Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/admin/sermons/new"
              className="flex items-center p-4 border border-secondary-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Plus className="h-5 w-5 text-primary-600 mr-3" />
              <span className="font-medium text-secondary-900">Add New Sermon</span>
            </Link>
            <Link
              to="/admin/events/new"
              className="flex items-center p-4 border border-secondary-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Plus className="h-5 w-5 text-primary-600 mr-3" />
              <span className="font-medium text-secondary-900">Create Event</span>
            </Link>
            <Link
              to="/"
              target="_blank"
              className="flex items-center p-4 border border-secondary-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Users className="h-5 w-5 text-primary-600 mr-3" />
              <span className="font-medium text-secondary-900">View Live Site</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard

