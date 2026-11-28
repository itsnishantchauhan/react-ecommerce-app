import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./components/Home"
import Product from "./components/Product"
import Layout from './components/Layout'
import ProductDetail from './components/ProductDetail'
import BuyLater from './components/BuyLater'

const apiUrl = "https://fakestoreapi.com"

const rt = createBrowserRouter(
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
          loader: async ({ params }) => {
            const response = await fetch(`${apiUrl}/products`)

            if (!response.ok) {
              throw new Error("Failed to fetch product")
            }

            return response.json()
          }
        },

        {
          path: "/product/:id",
          element: <ProductDetail />,
          loader: async ({ params }) => {
            const response = await fetch(`${apiUrl}/products/${params.id}`)

            if (!response.ok) {
              throw new Error("Failed to fetch product")
            }

            return response.json()
          }
        },

        {
          path: "/buylater",
          element: <BuyLater/>
        }

      ]
    }
  ]
)

const App = () => {

  return (
    <>
      <RouterProvider router={rt} />
    </>
  )
}

export default App
