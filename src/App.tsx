import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'

// Components
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'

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

// Types
import type { AppProps } from './types/index.ts'

const App: React.FC<AppProps> = () => {
  return (
    <Router>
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
    </Router>
  )
}

export default App
