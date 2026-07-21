import { useState } from 'react'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTop from '../components/layout/BackToTop.jsx'
import FloatingButtons from '../components/layout/FloatingButtons.jsx'
import AppHeader from '../components/layout/AppHeader.jsx'
import BottomNav from '../components/layout/BottomNav.jsx'
import MobileMenu from '../components/layout/MobileMenu.jsx'

import Hero from '../components/sections/Hero.jsx'
import TrustStats from '../components/sections/TrustStats.jsx'
import WhyChooseUs from '../components/sections/WhyChooseUs.jsx'
import Departments from '../components/sections/Departments.jsx'
import Doctors from '../components/sections/Doctors.jsx'
import AboutAppointment from '../components/sections/AboutAppointment.jsx'
import Services from '../components/sections/Services.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import InsurancePartners from '../components/sections/InsurancePartners.jsx'
import Blog from '../components/sections/Blog.jsx'
import FAQ from '../components/sections/FAQ.jsx'
import Contact from '../components/sections/Contact.jsx'

import HomeTab from '../components/mobile/HomeTab.jsx'
import DoctorsTab from '../components/mobile/DoctorsTab.jsx'
import AppointmentTab from '../components/mobile/AppointmentTab.jsx'
import ServicesTab from '../components/mobile/ServicesTab.jsx'
import ProfileTab from '../components/mobile/ProfileTab.jsx'

const tabTitles = {
  home: 'HealthCare',
  doctors: 'Doctors',
  appointment: 'Appointments',
  services: 'Services',
  profile: 'Profile',
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const renderTab = () => {
    switch (activeTab) {
      case 'doctors':
        return <DoctorsTab onNavigate={setActiveTab} />
      case 'appointment':
        return <AppointmentTab />
      case 'services':
        return <ServicesTab />
      case 'profile':
        return <ProfileTab />
      default:
        return <HomeTab onNavigate={setActiveTab} />
    }
  }

  return (
    <>
      {/* ---------- DESKTOP: full scrolling marketing site ---------- */}
      <div className="hidden md:block">
        <Navbar />
        <main>
          <Hero />
          <TrustStats />
          <WhyChooseUs />
          <Departments />
          <Doctors />
          <AboutAppointment />
          <Services />
          <Testimonials />
          <InsurancePartners />
          <Blog />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <FloatingButtons variant="desktop" />
      </div>

      {/* ---------- MOBILE: app-shell with bottom tab navigation ---------- */}
      <div className="md:hidden min-h-[100dvh] flex flex-col bg-surface dark:bg-night-bg">
        <AppHeader title={tabTitles[activeTab]} onMenuOpen={() => setMenuOpen(true)} />
        <div className="flex-1 pb-24">{renderTab()}</div>
        <BottomNav active={activeTab} onChange={setActiveTab} />
        <FloatingButtons variant="mobile" />
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={setActiveTab} />
      </div>
    </>
  )
}
