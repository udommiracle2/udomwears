import { HiOutlineShoppingCart, HiOutlineUser } from "react-icons/hi"
import { HiBars3BottomRight } from "react-icons/hi2"
import { Link } from "react-router-dom"
import Search from "./Search"
import CartDrawer from "../Layout/CartDrawer"
import { useState } from 'react'
import { IoMdCloseCircle } from "react-icons/io"

const Navbar = () => {

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [navbarOpen, setNavbarOpen] = useState(false);

    const toggleNavbar = () => {
        setNavbarOpen(!navbarOpen);
    }
    
        const toggleCartDrawer = () => {
            setDrawerOpen(!drawerOpen);
        };

        return (
            <>
                <nav className="container mx-auto flex items-center justify-between py-4 px-6">
                    <div>
                        <Link to="/" className="text-2xl font-semibold">
                            Infinity Wears
                        </Link>
                    </div>

                    {/* { Header Links } */}
                    <div className="hidden md:flex space-x-6">
                        <Link to="#" className="hover:text-(--hover) text-sm font-semibold uppercase">
                            Men
                        </Link>
                        <Link to="#" className="hover:text-(--hover) text-sm font-semibold uppercase">
                            Women
                        </Link>
                        <Link to="#" className="hover:text-(--hover) text-sm font-semibold uppercase">
                            Kids
                        </Link>
                    </div>

                    <div className="flex items-center space-x-3.5">
                        <Link to="/profile" className="hover:text-(--hover)">
                            <HiOutlineUser className="h-7 w-7" />
                        </Link>

                        <button onClick={toggleCartDrawer} className="relative cursor-pointer hover:text-(--hover)">
                            <HiOutlineShoppingCart className="h-7 w-7 hover:text-(--hover)" />
                            <span className="bg-red-500 absolute rounded-full text-white px-1.5 py-0.3 -top-2.5">
                                40
                            </span>
                        </button>

                        {/* {Search} */}
                        <div className="overflow-hidden">
                            <Search />
                        </div>
                    

                        <button onClick={toggleNavbar} className="cursor-pointer">
                            <HiBars3BottomRight className="h-7 w-7 hover:text-(--hover)" />
                        </button>
                    </div>
                </nav>
                <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
                




                {/* {Navbar functionality} */}
                <div className={`fixed top-0 left-0 w-[75%] sm:w-[50%] md:w-1/3 h-full transition-transform duration-300 bg-(--cartBg) transform shadow-lg z-50 ${navbarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <div className="flex justify-end p-4">
                        <button onClick={toggleNavbar}>
                            <IoMdCloseCircle className="cursor-pointer w-9 h-9 text-(--beige) hover:text-(--hover)" />
                        </button>
                    </div>
                    <div className="p-4">
                        <h2 className="text-2xl mb-3 font-semibold text-(--topbarBg)">Menu</h2>
                        <nav className="space-y-4">
                            <Link to="#" onClick={toggleNavbar} className="block text-(--beige) hover:text-(--hover)">
                                Men
                            </Link>
                        
                            <Link to="#" onClick={toggleNavbar} className="block text-(--beige) hover:text-(--hover)">
                                Women
                            </Link>
                        
                            <Link to="#" onClick={toggleNavbar} className="block text-(--beige) hover:text-(--hover)">
                                Kids
                            </Link>
                        
                        </nav>
                    </div>
                </div>
            </>
        )
    }

export default Navbar;
