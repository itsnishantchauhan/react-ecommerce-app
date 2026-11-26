import React from 'react'
import { NavLink } from "react-router-dom"

const Navbar = () => {
    return (
        <div className='flex justify-center items-center gap-5 h-20 *:text-3xl'>
            <NavLink to="/" className="text-lg font-semibold hover:text-blue-500">Home</NavLink>
            <NavLink to="/product" className="text-lg font-semibold hover:text-blue-500">Product</NavLink>
        </div>
    )
}

export default Navbar
