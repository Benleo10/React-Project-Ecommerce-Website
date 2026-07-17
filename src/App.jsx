import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import File1 from './File1'
import File2 from './File2'
import Top from './Top'
import Middle from './Middle'
import Bottom from './Bottom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Top></Top>
     <Middle></Middle>
     <Bottom></Bottom>
    </>
  )
}

export default App
