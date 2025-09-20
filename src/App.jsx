import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import About from './component/About'
import Project from './component/Project'
import Language from './component/Language'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-[#171d32] h-auto w-[100vw] overflow-hidden'>
      <Navbar/>
      <Home/>
      <About/>
      <Language/>
      <Project/>
      <Footer/>
    </div>
  )
}

export default App
