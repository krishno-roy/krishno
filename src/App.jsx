import React from 'react'
import HeroSection from './componetn/HeroSection'
import AboutSection from './componetn/AboutSection'
import ServiceSection from './componetn/ServiceSection'
import Calendly from './componetn/Calendly'
import ServicesSection from './componetn/ServicesSection'
import ContactSection from './componetn/ContactSection'
import FAQSection from './componetn/FAQSection'
import CtaSection from './componetn/CtaSection'
import FooterSection from './componetn/FooterSection'
import Form from './componetn/Form'
import PricingSection from './componetn/PricingSection'
import Testimonials from './componetn/Testimonials'


const App = () => {
  return (
    <div>
     
      <HeroSection/>
      <AboutSection/>
      <Form/>
      <ServiceSection/>
      <Calendly/>
      <ServicesSection/>
      <ContactSection/>
      <Testimonials/>
      <PricingSection/>
      <FAQSection/>
      <CtaSection/>
      <FooterSection/>
    </div>
  )
}

export default App

