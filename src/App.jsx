import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 import Navbar from './pages/navbar'
import About from './pages/about' 
import Starfield from './pages/bg.jsx'

function App() {
 return(
  <>
 
 <Starfield/>
   <div className="absolute items-center justify-center z-50">
<Navbar/>
 <About/> 
      </div>

</>
 )}

export default App
