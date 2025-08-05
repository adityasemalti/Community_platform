import React from 'react'
import Login from './pages/Login'
import {Routes, Route} from 'react-router-dom'
import {  Toaster } from 'react-hot-toast'
import Home from './pages/Home'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import ProfilePage from './pages/ProfilePage'
import PostDetails from './pages/PostDetails'
const App = () => {
  return (
   <>
   <Toaster/>
   <Routes>
    <Route path="/" element={<Home/>} />
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/profile' element={<ProfilePage/>}/>
    <Route path='/post/:id' element={<PostDetails/>}/>
    
   </Routes>
   
   </>
 
  )
}
export default App
