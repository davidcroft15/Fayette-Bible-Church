import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, FileText, ExternalLink } from 'lucide-react'

const ContentManagement: React.FC = () => {
  const pages = [
    {
      title: 'Home Page',
      file: 'src/pages/Home.tsx',
      description: 'Hero section, featured sermons, ministries overview, and call-to-action',
      sections: ['Hero text', 'Latest 3 sermons', 'Ministries preview', 'About section']
    },
    {
      title: 'About Page',
      file: 'src/pages/About.tsx',
      description: 'Church history, values, mission, beliefs, and leadership',
      sections: ['Our Story', 'Our Values', 'Our Mission', 'Our Beliefs', 'Leadership', 'Plan of Salvation']
    },
    {
      title: 'Ministries Landing',
      file: 'src/pages/Ministries.tsx',
      description: 'Overview of all ministry areas',
      sections: ['Ministry cards', 'Descriptions']
    },
    {
      title: 'Church Ministry',
      file: 'src/pages/Church.tsx',
      description: 'Sunday schedule and service information',
      sections: ['Sunday Schedule', 'Service features', 'Contact info']
    },
    {
      title: 'School Ministry',
      file: 'src/pages/SchoolMinistry.tsx',
      description: 'Grace Christian Academy information',
      sections: ['School features', 'Programs', 'Contact info']
    },
    {
      title: 'Youth & Children',
      file: 'src/pages/YouthChildren.tsx',
      description: 'Youth and children programs',
      sections: ['Youth programs', 'Children programs', 'Current topics', 'Special events']
    },
    {
      title: 'Contact Page',
      file: 'src/pages/Contact.tsx',
      description: 'Contact form and church information',
      sections: ['Google Form embed', 'Contact info', 'Office hours', 'Map']
    },
    {
      title: 'Events Page',
      file: 'src/pages/Events.tsx',
      description: 'Church events and calendar',
      sections: ['Sunday service (auto-updates)', '3 customizable events']
    }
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
              <h1 className="text-2xl font-bold text-secondary-900">Content Management</h1>
              <p className="text-sm text-secondary-600">Edit website pages and content</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pages.map((page, index) => (
              <motion.div
                key={page.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-1">
                      {page.title}
                    </h3>
                    <code className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {page.file}
                    </code>
                  </div>
                  <FileText className="h-5 w-5 text-secondary-400" />
                </div>
                
                <p className="text-secondary-600 text-sm mb-4">
                  {page.description}
                </p>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-secondary-500 uppercase">Editable Sections:</p>
                  <ul className="space-y-1">
                    {page.sections.map((section, idx) => (
                      <li key={idx} className="text-sm text-secondary-600 flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2"></span>
                        {section}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8"
          >
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">How to Edit Content</h2>
            <div className="space-y-4 text-secondary-700">
              <div>
                <h3 className="font-semibold mb-2">1. Open the file in your code editor</h3>
                <p className="text-sm">Navigate to the file path shown above in your project</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">2. Find the section you want to edit</h3>
                <p className="text-sm">Look for comments or section headers that match the editable sections listed</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3. Make your changes</h3>
                <p className="text-sm">Update text, dates, descriptions, or other content</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">4. Save and push to GitHub</h3>
                <p className="text-sm">Your changes will automatically deploy to the live site</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-blue-200">
              <p className="text-sm text-secondary-600">
                <strong>Note:</strong> Content is stored in React components as code. This gives you full control over the design and layout. 
                For frequently changing content like sermons and events, use the dedicated management tools in this admin portal.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ContentManagement

