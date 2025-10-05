import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter,setCounter]=useState(7)

// let counter=7;
 const addvalue=function app(){
  console.log("value added",counter)
  counter=counter+1;
  setCounter(counter);
 }

 const removeValue= function app(){
  console.log("value remved", counter);
  counter= counter-1;
  setCounter(counter);
 }

  return (
    <>
     <h1>react</h1>
     <h2>counter value:{counter}</h2>
     <button onClick={addvalue}>Add value{counter}</button>
     <br></br>
     <button onClick={removeValue}>remove value{counter}</button>
    </>
  )
}

export default App
