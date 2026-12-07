import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import AboutHero from '../../Layouts/About/Hero/Hero'
import GuidingIdeals from '../../Layouts/About/GuidingIdeals/GuidingIdeals'
import WhyChooseCTA from '../../Layouts/About/WhyChooseCTA/WhyChooseCTA'

function About() {
  return (
    <div>
        <Navbar />
        <AboutHero />
        <GuidingIdeals />
        <WhyChooseCTA />
        <Footer />
    </div>
  )
}

export default About