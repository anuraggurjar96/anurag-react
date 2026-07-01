import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter,setCounter] = useState(15)
  //let counter = 15


  const addValue = () => {
    if(counter >= 20){
      alert("Counter cannot be more than 20")
      return
    }
    counter += 1
    console.log("value added",Math.random()); 
    setCounter(counter)
  }

  const removeValue = () => {
    if(counter <= 0){
      alert("Counter cannot be less than 0")
      return
    }
    counter -= 1
    console.log("value removed",Math.random())
    setCounter(counter)
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Count: {counter}</h2>

      <button
      onClick={addValue}
      >Add Value</button>
      
      <br />
      <button
      onClick={removeValue}
      >Remove Value</button>
      <br />
      <button
      onClick={() => setCounter(0)}
      >Reset Value</button>
    </>
  )
}

export default App
