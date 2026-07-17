import React from 'react'
import './Product.css'
import { useState } from 'react'


function Product({data}) {
  const[value, setValue] = useState("Add to Cart")
  const[classes, setClasses] = useState("Addbutton")
  const[classes1, setClasses1] = useState("product")
  return (
    <div className={classes1}>
        <h3>{data.name}</h3>
        <img src={data.src} alt="Product Image" />
        <h3>Price ${data.price}</h3>
        <button className={classes} onClick = {() => {setValue("Booked");
                                                      setClasses("Addbutton1");
                                                      setClasses1("product1")}
                                                }>{value}</button>
    </div>
  )
}

export default Product