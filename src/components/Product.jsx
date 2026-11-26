import React from 'react'
import { useLoaderData } from 'react-router-dom'

const Product = () => {

  const data= useLoaderData()
  console.log(data)

  return (
    <div className='bg-orange-600'>
      {data.map((product)=>{
        return (
        <div key={product.id}>
          <h1>{product.title}</h1>
          <p>{product.price}</p>
          <p>{product.description}</p>
        </div>)
      })}
    </div>
  )
}

export default Product
