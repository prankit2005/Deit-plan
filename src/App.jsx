import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import {BrowserRouter,Route,Routes}from'react-router-dom'
import Home from './assets/Pages/Home'
import Signup from './assets/Pages/Signup'
import Login from './assets/Pages/Login'
import About from './assets/Pages/About'
import Plans from './assets/Pages/Plans'
import FitnessPlan from './assets/Pages/FitnessPlan'
import TagetForm  from './assets/Pages/TargetForm'
import TargetForm from './assets/Pages/TargetForm'
import Dashboard from './assets/Pages/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/plans' element={<Plans/>}/>
      <Route path='/fitnessplan' element={<FitnessPlan/>}/>
      <Route path='/Target-setup' element={<TargetForm/>}/>
      <Route path='/Dashboard' element={<Dashboard/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
