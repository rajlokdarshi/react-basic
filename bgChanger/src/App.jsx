import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './new.css'
 

function App() {
  let [colour, setColour] = useState("olive");
  function red(){
setColour(colour="red");
  }
  function blue(){
    setColour(colour="blue");
      }

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: colour }}
    >
<button onClick={red}>RED</button>
<button onClick={blue}>BLUE</button>
    </div>
  );
}

export default App
