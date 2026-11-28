import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Loader from './Loader'

const Product = () => {

  const data = useLoaderData()
  console.log(data)

  return (
    <div className="bg-black grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">

      {data.map((product) => {
        return (

          <Link to={`/product/${product.id}`} key={product.id}>

            <div className="w-60 min-h-90 p-4 rounded-xl shadow-md bg-gray-700 text-white flex flex-col gap-5 justify-between">
              <img src={product.image} className="w-full h-48 object-contain hover:scale-110 transition-transform" />
              <div className='font-bold line-clamp-2 hover:text-blue-500'>{product.title}</div>
              <div><span className='bg-green-600 rounded-[5px] p-0.5'>⭐{product.rating.rate}</span> | {product.rating.count}</div>
              <p className='font-semibold'>$ {product.price.toFixed(2)}</p>
            </div>
            
          </Link>)
      })}

    </div>
  )
}

export default Product
