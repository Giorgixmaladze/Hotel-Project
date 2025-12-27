import { useContext } from 'react'
import { SidebarContext } from '../context/SidebarContext'
import { Link } from 'react-router-dom'
import useScroll from '../hooks/useScroll'
import Sidebar from './Home/Sidebar'

const Header = () => {
    const { openSidebar } = useContext(SidebarContext)
    const scrolled = useScroll()

    return (
        <header
            id="navbar"
            className={`fixed w-full bg-white z-50 transition-all duration-500 shadow-sm`}
        >
            <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-[70px]">

                <h1 className="text-3xl font-semibold text-cyan-400">
                    Hotel Goa
                </h1>


                <nav className="hidden min-lg:flex items-center gap-10 font-semibold">
                    <Link
                        to="/"
                        className={`hover:text-[#deb86d] text-gray-800`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/rooms"
                        className={`hover:text-[#deb86d] ${scrolled ? 'text-gray-800' : 'text-gray-800'
                            }`}
                    >
                        Rooms
                    </Link>
                    <Link
                        to="/contact"
                        className={`hover:text-[#deb86d] ${scrolled ? 'text-gray-800' : 'text-gray-800'
                            }`}
                    >
                        Contact Us
                    </Link>
                    <Link
                        to="/gallery"
                        className={`hover:text-[#deb86d] ${scrolled ? 'text-gray-800' : 'text-gray-800'
                            }`}
                    >
                        Gallery
                    </Link>

                   
                    <Link to="/booking" className="ml-4">
                        <button className="bg-[#deb86d] text-white font-bold uppercase px-5 py-2 flex items-center gap-2 rounded-sm hover:bg-[#caa75e] transition">
                            <img src="/calendar.svg" alt="calendar icon" className="w-4" />
                            Book Online
                        </button>
                    </Link>
                </nav>

                <button
                    onClick={openSidebar}
                    className="min-lg:hidden focus:outline-none"
                >
                    <img src="/burger_menu(grey).svg" alt="menu" className="w-8" />
                </button>

             
                <Sidebar />
            </div>
        </header>
    )
}

export default Header