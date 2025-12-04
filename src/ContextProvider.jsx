import React, { useState } from 'react'
import { Theme } from './Context'

function ContextProvider({children}) {
  console.log("provider");
  
 let data=[
  {
    "Purpose": "React is primarily used for building user interfaces particularly single-page applications where data changes frequently. It focuses on the view layer of web applications."
  },
  {
    "Components":"React applications are built using components, which are reusable, self-contained unit"
  },
  {
    "Declarative Nature":"React is declarative meaning developers describe what the UI should look like, and React handles the updates efficiently, only changing what's necessary."
  },
  {
    "Virtual DOM":"React utilizes a virtual DOM (Document Object Model) in memory. It compares the virtual DOM with the actual browser DOM and only updates the necessary parts of the real DOM leading to improved performance."
  },
  {
    "JSX":"React commonly uses JSX (JavaScript XML) a syntax extension that allows writing HTML-like code within JavaScript. While optional JSX simplifies component creation and makes the code more readable."
  },
  {
    "History":" Developed by Jordan Walke at Facebook React was initially released in 2013 and has since become one of the most widely used JavaScript libraries for UI development."
  }
 ]


 const[login,setlogin]=useState(false)
const[name,setname]=useState("")

function handlelogin(){
  if (name=="mayuri" || name=="riya") {
     setlogin(true)
  }else{
    alert("enter valid name")
  }
}


function handlelogout(){
  setlogin(false)
  setname("")
}
  
 
      
  return (
    <Theme.Provider value={{data,login,setlogin,name,setname,handlelogin,handlelogout}}>
        {children}
    </Theme.Provider>
  )
}

export default ContextProvider