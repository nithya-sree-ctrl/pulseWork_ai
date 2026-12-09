import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Counter from './components/Counter'
import Login from './pages/Login'
import UserInput from './components/UserInput'
import { Routes, Route } from 'react-router-dom'
import Students from './components/Students'
import Settings from './components/Settings'
import About from './components/About'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
import Chatbot from "./components/Chatbot"


const App = () => {
  return (
  <>
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path='/' element={<DashBoard/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/students' element={<Students/>}/>
          <Route path='/Settings' element={<Settings/>}/>
          <Route path='/crash' element={<Crash/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/chatbot' element={<Chatbot/>}/>
          

        </Routes>
        </ErrorBoundary>
        
        {/*<Counter/>*/}
      </div>
      <Footer/> 
     {/* <Login/>*/}
     {/*<UserInput/>*/}      
   </>   
    
  )
}

export default App