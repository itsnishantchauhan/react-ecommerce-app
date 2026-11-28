import React from 'react'
import { NavLink } from "react-router-dom"

const Navbar = () => {
    return (
        <div className='flex justify-center items-center gap-5 h-20 *:text-3xl'>
            <NavLink to="/" className={({ isActive }) => {
                return `text-lg font-semibold hover:text-blue-500 ${isActive ? "text-blue-600" : ""
                    }`
            }} >Home</NavLink>


            <NavLink to="/product" className={({ isActive }) => {
                return `text-lg font-semibold hover:text-blue-500 ${isActive ? "text-blue-600" : ""
                    }`
            }}>Product</NavLink>
        </div>
    )
}

export default Navbar
