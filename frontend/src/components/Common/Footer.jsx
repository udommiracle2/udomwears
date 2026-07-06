import { BsTwitterX } from "react-icons/bs";
import { FiPhone } from "react-icons/fi";
import { IoLogoInstagram } from "react-icons/io";
import { PiTiktokLogo } from "react-icons/pi";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="py-10 bg-(--footerBg)">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 px-4 gap-14 lg:px-0">
                <div>
                    <h3 className="mb-3 text-2xl font-semibold text-(--topbarBg)">Newsletter</h3>
                    <p className="mb-3">Be the first to hear about our new products & limited offers.</p>
                    <p className="text-sm mb-5">Sign up and get 10% off your first order.</p>

                    <form action="" className="flex gap-2">
                        <input type="email" placeholder="Enter your email"
                            className="border rounded-[5px] w-full p-2.5 text-sm border-gray-300 focus:outline-none focus:ring-1 transition-all" required />
                        <button type="submit" className="btn2">Subscribe</button>
                    </form>
                </div>


                <div>
                    <h3 className="mb-3 font-semibold text-2xl text-(--topbarBg)">Shop</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Men
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Women
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Kids
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Footwears
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Sweatshirts
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-3 font-semibold text-2xl text-(--topbarBg)">Support</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                Features
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="hover:-(--hover) transition-colors">
                                FAQs
                            </Link>
                        </li>
                    </ul>
                </div>


                <div className="text-lg mb-3">
                    <h3 className="mb-3 font-semibold text-2xl text-(--topbarBg)">Follow Us</h3>
                    <div className="flex items-center space-x-3 mb-4">
                        <a href="#" className="hover:text-(--hover)" rel="noopener noreferrer" target="_blank">
                            <BsTwitterX className="h-6 w-6"/>
                        </a>
                        <a href="#" className="hover:text-(--hover)" rel="noopener noreferrer" target="_blank">
                            <IoLogoInstagram className="h-6 w-6"/>
                        </a>
                        <a href="#" className="hover:text-(--hover)" rel="noopener noreferrer" target="_blank">
                            <PiTiktokLogo className="h-6 w-6"/>
                        </a>
                    </div>
                    <p>Call Us <FiPhone className="inline-block mr-2" />
                        <a href="tel: +2349022206167" className="hover:text-(--hover)">+(234) 902 220 6167</a>
                    </p>
                </div>
            </div>

            <div className="container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6">
                <p className="text-center text-sm"> 2025, Udom Wears. All Rights Reserved.</p>
            </div>
        </footer>
    )
}

export default Footer;
