import React from 'react'
import { useState } from 'react'

function Condition() {
    const [isLogin,setIsLogin]=useState(false)
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
  return (
    <>
    <div>
      {
        isLogin ? (
        <>
          <h1>Welcome Back</h1>
          <p><h2>{name}</h2></p>  
          <p><h2>{email}</h2></p>  
        </>
        ):(
        <>
          <h1>Login Page</h1>
          <input type="text" placeholder="enter your name" value={name} onChange={(e)=>{setName(e.target.value)}} /><br/><br/>
          <input type="text" placeholder="enter your email" value={email} onChange={(e)=>{setEmail(e.target.value)}} /><br/><br/>
          <button onClick={()=>{setIsLogin(true)}}>Submit</button>
        </>
        )}
    </div>
    </>
  )
}

export default Condition