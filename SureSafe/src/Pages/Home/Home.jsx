import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import Hero from '../../Layouts/Home/Hero/Hero'
import ShopSections from '../../Layouts/Home/ShopSections/ShopSection'
import WhyChoose from '../../Layouts/Home/WhyChoose/WhyChoose'
import EssentialsBulk from '../../Layouts/Home/EssentialBulk/EssentialBulk'
import Testimonials from '../../Layouts/Home/Testimonials/Testimonial'
import { useCart } from '../../Context/CartContext'

function Home() {
  const { addToCart } = useCart();
  return (
    <div className='bg-[#F9F9FF]'>
        <Navbar />
        <Hero />
<ShopSections onAddToCart={addToCart} />
        <WhyChoose />
        <EssentialsBulk />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default Home