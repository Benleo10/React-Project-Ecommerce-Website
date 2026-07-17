import React from 'react'
import './Middle.css'
import Product from './Product'

function Middle() {
    let pname1 = {name:"Laptop", src:"https://4.imimg.com/data4/TV/UT/MY-7572932/laptop-computer.jpeg", price: 20};
    let pname2 = {name:"Phone", src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe_GaQZesjA8W5IjS_2ceGA7-BJkmkp_yDDHu-0Hkw6Q&s=10", price: 10};
    let pname3 = {name:"Tablet", src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp3da7JrYLL3LC1gess8IGBv6CIieDjtEud5-RJ_8v-Q&s=10", price: 50};
    let pname4 = {name:"Pods", src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3SUA1HFkHqlYAI-iMkphgYsFzpDRH17xtxM7YF9SiDw&s=10", price: 5};
  return (
    <div className="middle">
<br/>
        <div className="product-container">
            <Product data={pname1}></Product> 
            <Product data={pname2}></Product> 
            <Product data={pname3}></Product>
            <Product data={pname4}></Product>
        </div>
<br/>
        <div className="product-container">
            <Product data={pname1}></Product> 
            <Product data={pname2}></Product> 
            <Product data={pname3}></Product>
            <Product data={pname4}></Product>
        </div>
<br/>
        <div className="product-container">
            <Product data={pname1}></Product> 
            <Product data={pname2}></Product> 
            <Product data={pname3}></Product>
            <Product data={pname4}></Product>
        </div>

<br/>
        <div className="product-container">
            <Product data={pname1}></Product> 
            <Product data={pname2}></Product> 
            <Product data={pname3}></Product>
            <Product data={pname4}></Product>
        </div>

    </div>
  )
}

export default Middle