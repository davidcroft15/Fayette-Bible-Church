import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'

// Components
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'

// Pages
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'
import Sermons from './pages/Sermons.tsx'
import SermonSeries from './pages/SermonSeries.tsx'
import Events from './pages/Events.tsx'
import Contact from './pages/Contact.tsx'
import School from './pages/School.tsx'
import Ministries from './pages/Ministries.tsx'
import ChurchMinistry from './pages/Church.tsx'
import SchoolMinistry from './pages/SchoolMinistry.tsx'
import YouthChildren from './pages/YouthChildren.tsx'

// Admin Pages - Temporarily disabled for build
// import AdminLogin from './pages/admin/Login.tsx'
// import AdminDashboard from './pages/admin/Dashboard.tsx'
// import SermonManagement from './pages/admin/SermonManagement.tsx'
// import SermonSeriesForm from './pages/admin/SermonSeriesForm.tsx'
// import SermonList from './pages/admin/SermonList.tsx'
// import SermonForm from './pages/admin/SermonForm.tsx'
// import EventsManagement from './pages/admin/EventsManagement.tsx'
// import EventForm from './pages/admin/EventForm.tsx'
// import Settings from './pages/admin/Settings.tsx'
// import ContentManagement from './pages/admin/ContentManagement.tsx'
// import AboutContentEditor from './pages/admin/AboutContentEditor.tsx'
// import MinistriesEditor from './pages/admin/MinistriesEditor.tsx'
// import HomeEditor from './pages/admin/HomeEditor.tsx'

// Types
import type { AppProps } from './types/index.ts'

const App: React.FC<AppProps> = () => {
  return (
    <Router>
      <Routes>
        {/* Admin Routes (No Header/Footer) - Temporarily disabled for build */}
        {/* <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/sermons" element={<ProtectedRoute><SermonManagement /></ProtectedRoute>} />
        <Route path="/admin/sermons/series/new" element={<ProtectedRoute><SermonSeriesForm /></ProtectedRoute>} />
        <Route path="/admin/sermons/series/:id/edit" element={<ProtectedRoute><SermonSeriesForm /></ProtectedRoute>} />
        <Route path="/admin/sermons/series/:seriesId/sermons" element={<ProtectedRoute><SermonList /></ProtectedRoute>} />
        <Route path="/admin/sermons/series/:seriesId/sermon/new" element={<ProtectedRoute><SermonForm /></ProtectedRoute>} />
        <Route path="/admin/sermons/series/:seriesId/sermon/:sermonId/edit" element={<ProtectedRoute><SermonForm /></ProtectedRoute>} />
        <Route path="/admin/events" element={<ProtectedRoute><EventsManagement /></ProtectedRoute>} />
        <Route path="/admin/events/new" element={<ProtectedRoute><EventForm /></ProtectedRoute>} />
        <Route path="/admin/events/:id/edit" element={<ProtectedRoute><EventForm /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/admin/settings/about" element={<ProtectedRoute><AboutContentEditor /></ProtectedRoute>} />
        <Route path="/admin/ministries" element={<ProtectedRoute><MinistriesEditor /></ProtectedRoute>} />
        <Route path="/admin/home" element={<ProtectedRoute><HomeEditor /></ProtectedRoute>} />
        <Route path="/admin/content" element={<ProtectedRoute><ContentManagement /></ProtectedRoute>} /> */}

        {/* Public Routes (With Header/Footer) */}
        <Route path="*" element={
          <div className="min-h-screen bg-white">
            <Header />
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/ministries" element={<Ministries />} />
                <Route path="/ministries/church" element={<ChurchMinistry />} />
                <Route path="/ministries/school" element={<SchoolMinistry />} />
                <Route path="/ministries/youth-children" element={<YouthChildren />} />
                <Route path="/sermons" element={<Sermons />} />
                <Route path="/sermons/series/:seriesId" element={<SermonSeries />} />
                <Route path="/events" element={<Events />} />
                <Route path="/school" element={<School />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </motion.main>
            <Footer />
            <ScrollToTop />
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App
