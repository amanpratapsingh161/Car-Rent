import React, { useState } from 'react'
import Navbar from './components/Navbar'
import {Route,Routes, useLocation } from 'react-router-dom'
// import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import MyBookings from './pages/MyBookings'
import Footer from './components/Footer'
import Home from './pages/Home'
import Layout from './pages/Owner/Layout'
import Dashboard from './pages/Owner/Dashboard'
import AddCar from './pages/Owner/AddCar'
import ManageCars from './pages/Owner/ManageCars'
import ManageBookings from './pages/Owner/ManageBookings'
import Login from './components/Login'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

const App = () => {

  const {showLogin}=useAppContext()
  const isOwnwePath=useLocation().pathname.startsWith('/owner')// navbar hidden for owner
  return (
    <>
    <Toaster/>
    {showLogin && <Login />}
    
      { !isOwnwePath && <Navbar />}


      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/car-details/:id' element={<CarDetails/>} />
        <Route path='/cars' element={<Cars/>} />
        <Route path='/my-bookings' element={<MyBookings/>} />
        <Route path='/owner' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path="add-car" element={<AddCar/>}/>
          <Route path="manage-cars" element={<ManageCars/>}/>
          <Route path="manage-bookings" element={<ManageBookings/>}/>
        </Route>
      </Routes>
     { !isOwnwePath && < Footer/>}
    </>
  )
}

export default App