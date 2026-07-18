import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

function UseEffect() {
const[count1, setCount1] = useState(0)
const[count2, setCount2] = useState(0)
useEffect(() => {
    console.log("Side Effect Happened");
    if(count2>10)
     {
        setCount2(0);
     }
    },[count2]
);
  return (
    <div>
        <h1>The Count1 is {count1}</h1>
        <h1>The Count2 is {count2}</h1>
        <button onClick = {() => setCount1(count1+1)}>Count1</button>
        <button onClick = {() => setCount2(count2+1)}>Count2</button>
    </div>
  )
}

export default UseEffect