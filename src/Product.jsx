import React from 'react'
import './Product.css'
import { useState } from 'react'


function Product({data}) {
  const[value, setValue] = useState("Add to Cart")
  return (
    <div className="product">
        <h3>{data.name}</h3>
        <img src={data.src} alt="Product Image" />
        <h3>Price ${data.price}</h3>
        <button onClick = {() => setValue("Booked")}>{value}</button>
    </div>
  )
}

export default Product