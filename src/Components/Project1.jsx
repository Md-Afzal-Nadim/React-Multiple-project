import React, { use } from 'react'
import { useState } from 'react';

function Project1() {

  const [title, setTitle]=useState("");
  const [user,setallUsers]=useState([]);
  const [email,setEmail]=useState("");

  const handleSubmit=(e)=>{
    e.preventDefault();

    setallUsers([...user,{title,email}]);
    setTitle("");
    setEmail("");
  }
  return (

    <div>
      <h1 className='flex items-center justify-center text-3xl'>Form Handling</h1>
      <form  onSubmit={(e)=>{
        handleSubmit(e);
      }}>
        <input className="border-2 px-5 py-2 rounded m-2 w-[48%]" type="text" placeholder='Enter name'
        value={title}
        required
        onChange={(e)=>{
          setTitle(e.target.value);
        }}/>
        <input  className="border-2 px-5 py-2 rounded m-2 w-[48%]"type="email" placeholder='Enter email'
        value={email} required
        onChange={(e)=>{
          setEmail(e.target.value);
        }}/>
        <button className='border-2'>Submit</button>
      </form>

      {user.map(function(elem,idx){
        return <div key={idx}>
          <h4>{elem.title}</h4>
          <p>{elem.email}</p>
          </div>
      })}
    </div>
  )
}

export default Project1
