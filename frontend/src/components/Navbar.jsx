import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(){
    return (
    <nav className="bg-blue-500 text-2xl p-4 text-white">
        <h1 className="text-xl font-bold 
        ">Student Management System</h1>
        <h2 className="font-bold"> Menu</h2>
                <Link to="/" className="mt-3"> Dashboard </Link>
                <Link to="/about" className="mt-3"> About </Link>
                <Link to="/students" className="mt-3"> Students</Link>
                <Link to="/settings" className="mt-3"> Settings</Link>
                <Link to="/register" className="mt-3"> Register</Link>
                <Link to="/login" className="mt-3">Login</Link>

    </nav>
    )
}

export default Navbar