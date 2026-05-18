import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaPhoneAlt, FaCarSide } from 'react-icons/fa'
import logo_car from '../assets/CarLogo.png'

const Navbar = () => {
  return (
    <div className="shadow-md bg-white px-8 py-4">
      <div className="flex items-center justify-between">

         
        <div className="flex items-center gap-3">
          <img
            src={logo_car}
            alt="Car Logo"
            className="w-14"
          />

          <div>
            <h2 className="text-2xl font-bold text-black">
              Car Rental
            </h2>
            <p className="text-sm text-gray-500">
              Drive Your Dream
            </p>
          </div>
        </div>

         <nav className="flex items-center gap-8 text-lg font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/vehicles"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Vehicles
          </NavLink>

          <NavLink
            to="/details"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Details
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Contact
          </NavLink>
        </nav>

       
        <div className="flex items-center gap-4">

          <div className="bg-blue-100 p-3 rounded-full">
            <FaPhoneAlt className="text-blue-600 text-xl" />
          </div>

          <div>
            <h2 className="text-sm text-gray-500">
              Need Help?
            </h2>

            <p className="font-bold text-black">
              +855 16 903 850
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Navbar