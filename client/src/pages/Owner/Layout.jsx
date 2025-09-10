import React, { useEffect } from 'react'
import NavabarOwner from '../../components/Owner/NavabarOwner'
import Sidebar from '../../components/Owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
    const {isOwner,navigate}=useAppContext()

    useEffect(()=>{
      if(!isOwner){
        navigate('/')
      }
    },[isOwner])

  return (
    <div className='flex flex-col'>
        <NavabarOwner/>
        <div className='flex'>
            <Sidebar/>
            <Outlet/>
        </div>

    </div>
  )
}

export default Layout