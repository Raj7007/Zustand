import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import useCounteStore from './zustand/Store'
function App() {
  const {count,increment,decrement,reset,customIncrement}=useCounteStore();

  return (
    <>
    <h2>Zustand</h2>
    <h2>{count}</h2>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    <button onClick={reset}>Reset</button>
    <button onClick={()=>customIncrement(5)}>Increment by 5</button>
    </>
  )
}

export default App
