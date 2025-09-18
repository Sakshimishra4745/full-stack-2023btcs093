import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="w-full sticky top-0 z-50">
      <nav className="flex items-center justify-between bg-black bg-opacity-90 backdrop-blur-md px-8 py-4 text-white  shadow-xl transition-all duration-300 relative">
      
        <div className="hidden md:flex items-center space-x-10">
          <img
            src="https://i.pinimg.com/736x/0e/ca/cf/0ecacfbbd9c72e34e9c8f71453bb254c.jpg"
            alt="Logo"
            className="h-12 w-12 rounded-full border-2 border-orange-500 shadow"
          />
          <Link className="font-bold text-xl hover:text-orange-500 transition" to="/">Home</Link>
          <Link className="font-bold text-xl hover:text-orange-500 transition" to="/contact">Contact</Link>
          <Link className="font-bold text-xl hover:text-orange-500 transition" to="/blog">Blog</Link>
          <Link className="font-bold text-xl hover:text-orange-500 transition" to="/info">Info</Link>
        </div>
      
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
            aria-label="Open Menu"
          >
            <Menu className="w-8 h-8 text-orange-500" />
          </button>
        </div>
    
        <div className="hidden md:block">
          <button className="px-6 py-2 bg-orange-500 text-black font-semibold rounded-lg shadow hover:bg-orange-600 transition">
            Sign In
          </button>
        </div>
      </nav>
     
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black bg-opacity-95 backdrop-blur-md rounded-b-xl shadow-lg z-40">
          <div className="flex flex-col items-center py-4 space-y-4">
            <Link className="font-bold text-xl hover:text-orange-500 transition" to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link className="font-bold text-xl hover:text-orange-500 transition" to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link className="font-bold text-xl hover:text-orange-500 transition" to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
            <Link className="font-bold text-xl hover:text-orange-500 transition" to="/info" onClick={() => setMenuOpen(false)}>Info</Link>
            <button className="px-6 py-2 bg-orange-500 text-black font-semibold rounded-lg shadow hover:bg-orange-600 transition">
              Sign In
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar