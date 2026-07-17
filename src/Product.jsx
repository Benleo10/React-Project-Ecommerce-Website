import React from 'react'
import './Product.css'


function Product({data}) {
  
  return (
    <div className="product">
        <h3>{data.name}</h3>
        <img src={data.src} alt="Product Image" />
        <h3>Price ${data.price}</h3>
        <button>Add to Cart</button>
    </div>
  )
}

export default Product