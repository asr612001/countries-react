import React, { useState } from 'react'

const App = () => {
  const [color,Setcolor]= useState("olive")
  return (
    <>
    <div className='w-full h-screen duration-200'    
      style={{backgroundColor: color}}>
          <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 '>

           <div className='fixed flex flex-wrap justify-center gap-3 shadow-lg bg-white px-10 py-3 rounded-3xl'>
            
            <button onClick = {()=> Setcolor("red")}
            className='outline-none px-10 py-3 rounded-full text-white shadow-lg' 
            style={{background: "red"}}>red</button>


            <button onClick = {()=> Setcolor("green")}
            className='outline-none px-10 py-3 rounded-full text-white shadow-lg' 
            style={{background: "green"}}>green</button>


            <button onClick= {()=> Setcolor("blue")} 
            className='outline-none px-10 py-3 rounded-full text-white shadow-lg' 
            style={{background: "blue"}}>blue</button>
 </div>
      </div>
           </div>
    </>
  )
}

export default App