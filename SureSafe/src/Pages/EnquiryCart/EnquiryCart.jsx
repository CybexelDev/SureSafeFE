import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import EnquiriesCart from '../../Layouts/EnquiryCart/EnquiriesCart'

function EnquiryCart() {
  return (
    <div>
        <Navbar />
        <EnquiriesCart />
        <Footer />
    </div>
  )
}

export default EnquiryCart