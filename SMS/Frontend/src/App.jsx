import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Footer from './components/Footer.jsx'
import DashBoard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import About from './components/about.jsx'
import Students from './components/Students.jsx'
import Settings from './components/Settings.jsx'
import { Route, Routes } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Crash from './pages/Crash.jsx'
import Register from './pages/Register.jsx'
import AI from './pages/AI.jsx'

const App = () => {
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar/>
 
      <div className="flex flex-1">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path="/" element={<DashBoard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/students" element={<Students/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/crash" element={<Crash/>}/>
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