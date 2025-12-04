import React, { useState } from 'react'
import User from './User'
import ContextProvider from './ContextProvider'

function App() {
  return(
<ContextProvider>
    <User/>
  </ContextProvider>
  )
  
}

export default App