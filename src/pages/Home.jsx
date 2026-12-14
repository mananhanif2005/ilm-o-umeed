import React from 'react'
import  Hero from '../components/home-page/Hero'
import FeatureHighlights from '../components/home-page/FeatureHighlights'
import AboutSection from '../components/home-page/AboutSection'
import AcademicsSection from '../components/home-page/AcademicsSection'
import AdmissionsSection from '../components/home-page/AdmissionsSection'
import CampusSection from '../components/home-page/CampusSection'
import ContactSection from '../components/home-page/ContactSection'
import TestimonialsSection from '../components/home-page/TestimonialsSection'
import FaqSection from '../components/home-page/FaqSection'


const Home = () => {
  return (
  <>
  <Hero />
  <FeatureHighlights />
<AboutSection />
<AcademicsSection />
<AdmissionsSection />
<CampusSection />
<ContactSection />
<TestimonialsSection />
<FaqSection />

  
  
  
  </>
  )
}

export default Home