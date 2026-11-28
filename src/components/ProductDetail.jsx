import React from 'react'
import { useLoaderData } from 'react-router-dom'

const ProductDetail = () => {

    const item = useLoaderData()
    console.log(item)

    return (
        <div className="w-full h-full bg-gray-700 text-white flex flex-col justify-center items-center gap-2">

            <img src={item.image} className='h-80 w-80 object-contain py-5' />
            <h1 className='text-3xl font-semibold'> {item.title} | {item.category}</h1>
            <p className='text-center w-[75%]'> <span className='text-xl font-medium'>About the Item:</span>
                <br />
                {item.description}</p>
            <p className='font-semibold text-3xl'>Price: ${item.price}</p>
            <p className='text-lg'>Rating: ⭐{item.rating.rate} | Sell: {item.rating.count}</p>

        </div>
    )
}

export default ProductDetail
