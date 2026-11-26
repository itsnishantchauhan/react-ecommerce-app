import React from 'react'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./components/Home"
import Product from "./components/Product"
import Layout from './components/Layout'

const apiUrl = "https://fakestoreapi.com/products?"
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
            element: <Product />,
            loader: async () => {
              const response = await fetch(apiUrl)

              if (!response.ok) {
                throw new Error("Failed to fetch products")
              }

              return response.json()
            }
          }
        ]
      }
    ]
  )

const App = () => {
  
  return (
    <>
      <RouterProvider router={rout} />
    </>
  )
}

export default App
