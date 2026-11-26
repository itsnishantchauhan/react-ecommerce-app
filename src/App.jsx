import React from 'react'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./components/Home"
import Product from "./components/Product"
import Layout from './components/Layout'

const App = () => {

  const rout = createBrowserRouter(
    [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Home />
          },

          {
            path: "/product",
            element: <Product />
          }
        ]
      }
    ]
  )
  return (
    <>
      <RouterProvider router={rout} />
    </>
  )
}

export default App
