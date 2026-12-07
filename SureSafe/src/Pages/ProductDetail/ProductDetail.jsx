import React from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import Detail from '../../Layouts/ProductDetail/DetailsSection/Detail'
import RelatedProducts from '../../Layouts/ProductDetail/RelatedCard/RelatedCard'
import { PRODUCTS } from '../../data1/Products'

function ProductDetail() {
  const { id } = useParams()
  const product = PRODUCTS.find((p) => String(p.id) === id)

  return (
    <div>
      <Navbar />
      <Detail />
      {product && <RelatedProducts product={product} />}
      <Footer />
    </div>
  )
}

export default ProductDetail