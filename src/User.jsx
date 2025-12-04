import React, { useContext } from 'react'
import {  Theme } from './Context'
import Card from './Card'

function User() {
  console.log("user component");
  
    const {data,handlelogin,handlelogout,name,setname,login}=useContext(Theme)
  return (
 
    <div style={{}}>
      {
        !login && (
          <div>
           <h1 style={{marginLeft:"500px"}}>Login first</h1>
          <input type="text" placeholder='enter name'onChange={(e)=>setname(e.target.value)} 
          value={name} 
          style={{marginTop:"20px",marginLeft:"470px",padding:"10px",borderRadius:"10px",width:"200px"}}/>
      </div>
        )
      }
   
     {
      login ? (
      <div>
        <div style={{display:"flex"}}>
        <h1>Welcome React...</h1>
        <button onClick={handlelogout} style={{padding:"0px",width:"9rem",color:"white",borderRadius:"10px",backgroundColor:"black",marginLeft:"800px",margin:"20px"}}>logout</button>
        </div>
         <Card/>
      </div>
      ):(
        <div>
         
          <button onClick={handlelogin} style={{padding:"10px",width:"9rem",color:"white",borderRadius:"10px",backgroundColor:"black",marginTop:"30px",marginLeft:"500px"}}>login</button>


        </div>
      )
     }
       
    </div>
  )
}

export default User