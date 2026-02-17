import React, { useState } from 'react'
import Project1 from "./Components/Project1";
import Project2 from './Components/Project2';



function App() {

  const [num, setNum]=useState(3);

  const increment=()=>{
    setNum(num+1);
  }
  const decrement=()=>{
    setNum(num-1);
  }

  function jump(){
   setNum(num+10);
  }



  return (
    <>
    <div className='gap-24'>
    <div className='contener'>
      <h1 className='g'>{num}</h1>
      <div className='buttons'>
        <button className='btn' onClick={increment}>Increment</button>
        <button className='btn' onClick={decrement}>Decrement</button>
        <button className='btn' onClick={jump}>jump by 10</button>
        
      </div>
    </div>
    <Project1 />
    </div>
    <Project2 />
    </>
  )
}

export default App
