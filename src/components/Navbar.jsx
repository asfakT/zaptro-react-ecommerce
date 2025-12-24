import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { FaCaretDown } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { CgClose } from 'react-icons/cg'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import { useCart } from '../context/CartContext'
import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi'
import ResponsiveMenu from './ResponsiveMenu'

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {

    const { cartItem } = useCart()
    const [openNav, setOpenNav] = useState(false)

    const toggleDropdown = () => {
        setOpenDropdown(!openDropdown)
    }

    return (
        <div className='bg-white py-3 shadow-2xl px-4 md:px-0'>
            <div className='max-w-6xl mx-auto flex justify-between items-center'>

                {/* Logo + Location */}
                <div className='flex gap-7 items-center'>
                    <Link to='/'>
                        <h1 className='font-bold text-3xl'>
                            <span className='text-red-500 font-serif'>Z</span>aptro
                        </h1>
                    </Link>

                    {/* Location block */}
                    <div className='hidden md:flex gap-1 text-gray-700 items-center'>
                        <MapPin className='text-red-500' />

                        <span className='font-semibold'>
                            {location ? (
                                <div className='-space-y-2'>
                                    <p>{location.county}</p>
                                    <p>{location.state}</p>
                                </div>
                            ) : (
                                "Add Address"
                            )}
                        </span>

                        {/* Dropdown */}
                        <div className="relative">
                            <button className="cursor-pointer"
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    toggleDropdown()
                                }}
                            >
                                <FaCaretDown />
                            </button>

                            {openDropdown && (
                                <div
                                    className="absolute top-full left-0 mt-2 w-[250px] bg-white shadow-2xl z-50 border p-5 rounded-md"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <h1 className="font-semibold mb-4 text-xl flex justify-between">
                                        Change Location
                                        <button
                                            type="button"
                                            onClick={toggleDropdown}
                                        >
                                            <CgClose />
                                        </button>
                                    </h1>

                                    <button
                                        type="button"
                                        onClick={getLocation}
                                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400"
                                    >
                                        Detect my location
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Nav section */}
                <nav className='flex gap-7 items-center'>
                    <ul className='md:flex gap-7 items-center text-xl font-semibold hidden'>
                        <NavLink to={'/'} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Home</li></NavLink>
                        <NavLink to={"/products"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Products</li></NavLink>
                        <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>About</li></NavLink>
                        <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Contact</li></NavLink>
                    </ul>

                    <Link to='/cart' className='relative'>
                        <IoCartOutline className='h-7 w-7' />
                        <span className='bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white'>
                            {cartItem.length}
                        </span>
                    </Link>

                    <div className='hidden md:block'>
                        <SignedOut>
                            <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md" />
                        </SignedOut>
                        <SignedIn>
                            <UserButton />
                        </SignedIn>
                    </div>
                    {
                        openNav ? <HiMenuAlt3 onClick={() => setOpenNav(false)} className='h-7 w-7 md:hidden cursor-pointer' /> :
                         <HiMenuAlt1 onClick={() => setOpenNav(true)} className='h-7 w-7 md:hidden' />
                    }
                </nav>
            </div>
            <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} />
        </div>
    )
}

export default Navbar

