import React, { useContext } from 'react'
import { Theme } from './Context'

function Card() {
  console.log("card component");
  
    const {data}=useContext(Theme)
  return (
    <div  style={{border:"2px solid ",padding:"20px",margin:"20px",display:"grid",gridTemplateColumns:"repeat(3,1fr)"}}>
        {
          data.map((val,index)=>(
            <div style={{border:"1px solid black",padding:"20px",margin:"20px",boxShadow:"10px 10px 5px gray"}}>
                    <h2 style={{alignItems:"center"}}>{`${Object.keys(val)}`} </h2>  
                  <p>{`${Object.values(val)}`}</p>
            </div>
          ))
        }
    </div>
  )
}

export default Card