import React from 'react'
import Header from '../Header/Header'
import Footerr from '../footer/Footerr'
import { Outlet } from 'react-router-dom'

function SharedOut() {
  return (
    <>
      <Header/>
      <Outlet/>
      <Footerr/> 
    </>
  )
}

export default SharedOut
