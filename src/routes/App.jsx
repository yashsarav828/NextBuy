import { useState } from 'react'
import Header from '../components/header'
import Footer from '../components/Footer'
import Home from '../components/HomeItem'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

function App() {

  
  return (
    <>
    <Header/>
    <Outlet />
    <Footer/>
    </>
  )
}

export default App
