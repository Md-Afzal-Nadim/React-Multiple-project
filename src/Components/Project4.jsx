import React, { useState } from 'react'
import axios from  "axios"

function Project4() {

const [Getdata, setAllDeta] =useState([]);


const getData = async ()=>{
  const response= await axios.get("https://fakestoreapi.com/products");
  console.log(response.data)
  setAllDeta(response.data)
}
  return (
  
    <div className="h-scree text-white">
      <h1 className="flex align-center justify-center text-5xl">Api Axios Project </h1>

      <button onClick={getData} className='bg-white text-black '>Get Api</button>

      {Getdata.map(function(elem,idx){
        return (
          <div key={idx} className="border border-white m-4 p-4">
            <h1>{elem.title}</h1>
            <div>
              <img src={elem.image} alt="" className="w-32 h-32" />
            </div>
          </div>
        )
      })}
      
      
    </div>
    
      

      
  )
}

export default Project4
