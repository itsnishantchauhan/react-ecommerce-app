import React from 'react'
import { NavLink } from "react-router-dom"

const Navbar = () => {
    return (
        <div className='flex justify-center items-center gap-5 h-20 *:text-3xl sticky top-0 z-50 bg-gray-700 text-white border-b-2 border-white'>
            <NavLink to="/" className={({ isActive }) => {
                return `text-lg font-semibold hover:text-blue-500 ${isActive ? "text-blue-600" : ""
                    }`
            }} >Home</NavLink>


            <NavLink to="/product" className={({ isActive }) => {
                return `text-lg font-semibold hover:text-blue-500 ${isActive ? "text-blue-600" : ""
                    }`
            }}>Product</NavLink>

            <NavLink to="/buylater" className={({ isActive }) => {
                return `text-lg font-semibold hover:text-blue-500 ${isActive ? "text-blue-600" : ""
                    }`
            }}>BuyLater</NavLink>
        </div>
    )
}

export default Navbar
