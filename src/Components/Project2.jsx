import React, { useState } from "react";
import Cards from "./Cards";
import Project3 from "./Project3";

const Project2 = () => {

const [userName, setUserName] = useState("");
const [UrlImage, setUrlImage] =useState("");
const [userRole, setUserRole] =useState("");
const [userDescription, setDescription] =useState("");

const [allUser, setallUser] =useState([]);


const DeletHandale=(idx)=>{
  const copyUsers=[...allUser];
  copyUsers.splice(idx,1);
 setallUser(copyUsers);
}



  const submitHandle = (e) => {
    e.preventDefault();

   const oldUsers=[...allUser]
   oldUsers.push({userDescription,userName,userRole,UrlImage})
   setallUser(oldUsers);

    console.log(userName,UrlImage,userRole,userDescription);

    setUserName("");
    setUrlImage("");
    setUserRole("");
    setDescription('');
  };
  return (
    <>
    <div className="h-screen bg-black text-white">
      <h1 className="flex align-center justify-center text-5xl">Todo List</h1>
      <form
        onSubmit={(e) => {
          submitHandle(e);
        }}
        className="flex flex-wrap p-2 gap-5"
      >
        <input 
        value={userName}
        onChange={(e)=>{
          setUserName(e.target.value)
        }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[48%]"
          type="text"
          placeholder="enter your name"
        />
        <input
        value={UrlImage}
        onChange={(e)=>{
          setUrlImage(e.target.value)
        }}
          className="border-2 text-xl font-semibold  px-5 py-2 rounded m-2 w-[48%]"
          type="text"
          placeholder="Image URL"
        />
        <input
        value={userRole}
        onChange={(e)=>{
          setUserRole(e.target.value)
        }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[48%]"
          type="text"
          placeholder="enter your Role"
        />
        <input
        value={userDescription}
        onChange={(c)=>{
          setDescription(c.target.value)
        }}
          className="border-2 text-xl font-semibold  px-5 py-2 rounded m-2 w-[48%]"
          type="text"
          placeholder="enter Description"
        />
        <button className="border-2 text-xl active:scale-95 font-semibold   px-5 py-2 rounded m-2 w-[98%] bg-emerald-700">
          Create User
        </button>
      </form>
      
      
      
      
      <div className="px-4 py-10 gap-4 flex flex-wrap">
      {allUser.map(function(elem,idx){
        return <div key={idx}>
          <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      
      {/* Image */}
      <img
        className="w-full h-20  object-cover"
        src={elem.UrlImage}
        alt="profile"
      />

      {/* Content */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">{elem.userName}</h2>
        <p className="text-sm text-indigo-600 font-semibold mt-1">
          {elem.userRole}
        </p>

        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
          {elem.userDescription}
        </p>

        <button onClick={()=>{
          DeletHandale(idx)
        }}
          
          className="mt-5 px-2 py-2 bg-red-600 text-white">
          Remove
        </button>
      </div>
    </div>
          </div>
        
      })}
      </div>
    </div>

    <Project3/>
    </>
  );
};

export default Project2;
