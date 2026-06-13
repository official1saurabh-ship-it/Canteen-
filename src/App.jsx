import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './components/landing/LandingPage'
import AboutPage from './components/pages/AboutPage'
import ContactPage from './components/pages/ContactPage'
import PrivacyPolicy from './components/pages/PrivacyPolicy'
import TermsOfService from './components/pages/TermsOfService'
import CookiePolicy from './components/pages/CookiePolicy'
import GDPR from './components/pages/GDPR'
import Security from './components/pages/Security'
import HelpCenter from './components/pages/HelpCenter'
import Documentation from './components/pages/Documentation'
import ApiReference from './components/pages/ApiReference'
import StatusPage from './components/pages/StatusPage'
import CareersPage from './components/pages/CareersPage'
import BlogPage from './components/pages/BlogPage'
import PressKitPage from './components/pages/PressKitPage'
import PartnersPage from './components/pages/PartnersPage'
import Navbar from './components/shared/Navbar'
import ScrollToTop from './components/shared/ScrollToTop'

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      {children}
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <LandingPage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout>
              <ContactPage />
            </Layout>
          }
        />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/gdpr" element={<GDPR />} />
        <Route path="/security" element={<Security />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/api-reference" element={<ApiReference />} />
        <Route path="/status" element={<StatusPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/press-kit" element={<PressKitPage />} />
        <Route path="/partners" element={<PartnersPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
