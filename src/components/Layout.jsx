import React from 'react'
import Navbar from './Navbar'
import { Outlet, useNavigation } from 'react-router-dom'
import Loader from './Loader'

const Layout = () => {
  const navigation= useNavigation()

  return (
    <div>
      <Navbar/>
      {navigation.state === "loading" ? <Loader /> : <Outlet />}
    </div>
  )
}

export default Layout
