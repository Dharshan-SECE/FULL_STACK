import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/Dashboard'
import Login from './pages/Login'
import About from './components/about'
import Students from './components/Students'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Crash from './pages/Crash'
import Register from "./pages/Register"
import AI from "./pages/AI"

const App = () => {
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar/>
 
      <div className="flex flex-1">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/Students" element={<Students/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/Crash" element={<Crash/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/ai" element={<AI/>}/>
          
        </Routes>
        </ErrorBoundary>
        {/* <Counter/> */}
        
      </div>
      <Footer/>
      
      {/* <UserInput/>  */}
    </div>
  )
}

export default App
