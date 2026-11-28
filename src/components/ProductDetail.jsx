import React from 'react'
import { useLoaderData } from 'react-router-dom'

const ProductDetail = () => {

    const item = useLoaderData()
    console.log(item)

    return (
        <div className="w-full h-full bg-gray-700 text-white flex flex-col justify-center items-center">
            <img src={item.image} className='object-contain'/>
            <h1>Title: {item.title}</h1>
            <p>Price: {item.price}</p>
            <p>Description: {item.description}</p>
            <p>Rating: {item.rating.rate} | Sell: {item.rating.count}</p>
            <p>{item.category}</p>
        </div>
    )
}

export default ProductDetail
