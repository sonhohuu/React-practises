import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './components/Home'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
        <Navbar username = 'SONHO' />
        <Home bootcamp = "Rookies"  />
    </>
  )
}

export default App
