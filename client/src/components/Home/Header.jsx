import { useState, useEffect, useContext } from 'react'
import { SidebarContext } from '../../context/SidebarContext'
import useScroll from '../../hooks/useScroll'
import Sidebar from './Sidebar'
import { Link } from 'react-router-dom'

const Header = () => {
    const [scrolled] = useScroll()



    const { isMobile, isOpen, openSidebar } = useContext(SidebarContext)
    return (
        <header className={`w-full h-[50px] ${scrolled ? "bg-white fixed" : "bg-transparent"} absolute transition-all duration-500 min-[375px]:flex min-[375px]:items-center min-[375px]:justify-around`} id="navbar">
            <div className="flex justify-between items-center w-11/12 min-lg:justify-evenly min-xl:gap-10">
                <h1 className={`text-2xl font-semibold ${scrolled ? "text-cyan-400" : "text-white"} min-lg:text-3xl`}>Hotel Goa</h1>
                {isMobile ? (
                    <button className="" onClick={openSidebar}>
                        {scrolled ? (

                            <img src="/burger_menu(grey).svg" className='w-[35px]' />


                        ) : (

                            <img src="/burgerMenu.svg" alt="BurgerMenu" className='w-[35px]' />


                        )}

                    </button>
                ) : (
                    <nav className="flex gap-15 items-center">
                        <Link className={`${scrolled ? "text-gray-700" : "text-white"} hover:text-gray-700 min-xl:text-xl min-xl:font-bold`} to="/">Home</Link>
                        <Link className={`${scrolled ? "text-gray-700" : "text-white"} hover:text-gray-700 min-xl:text-xl min-xl:font-bold`} to="/rooms">Rooms</Link>
                        <Link  className={`${scrolled ? "text-gray-700" : "text-white"} hover:text-gray-700 min-xl:text-xl min-xl:font-bold`} to="/contact">Contact</Link>
                        <Link  className={`${scrolled ? "text-gray-700" : "text-white"} hover:text-gray-700 min-xl:text-xl min-xl:font-bold`} to="/gallery" >Gallery</Link>
                        <Link className="w-[170px]" to="/booking">
                            <button className="bg-[#deb86d] w-full flex items-center justify-center gap-2 pb-2 pt-2 text-white uppercase font-bold">
                                <img src="/calendar.svg" alt="" />
                                book online
                            </button>
                        </Link>
                    </nav>
                )}


                <Sidebar />

            </div>
        </header>
    )
}

export default Header