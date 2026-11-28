import React, { useContext } from 'react'
import { useLoaderData } from 'react-router-dom'
import MyContext from './MyContext'

const ProductDetail = () => {

    const item = useLoaderData()

    const {setCart }= useContext(MyContext)

    function addToCart(){
        return setCart((prev)=> prev + 1)
    }

    return (
        <div className="w-full h-full bg-gray-700 text-white flex flex-col justify-center items-center gap-2">

            <img src={item.image} className='h-80 w-80 object-contain py-5' />
            <h1 className='text-3xl font-semibold text-blue-500'> {item.title} | {item.category}</h1>
            <p className='font-semibold text-3xl'>Price: ${item.price}</p>
            <p className='text-lg'>Rating: ⭐{item.rating.rate} | Sell: {item.rating.count}</p>
            <p className='text-center w-[75%]'> <span className='text-xl font-medium'>About the Item:</span>
                <br />
                {item.description}</p>
            <button
                className='active:scale-95 active:bg-blue-800 bg-blue-500 transition-transform rounded-lg p-2.5 font-bold text-xl mb-2'
                onClick={addToCart}>
                Add To Card!</button>

        </div>
    )
}

export default ProductDetail
