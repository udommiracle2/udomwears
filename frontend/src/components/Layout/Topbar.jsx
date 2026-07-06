import { BsTwitterX } from "react-icons/bs";
import { IoLogoInstagram } from "react-icons/io5";
import { TbBrandMeta } from "react-icons/tb"


const Topbar = () => {
    return (
        <div className="bg-(--topbarBg)  text-black">
            <div className="container mx-auto flex justify-between items-center py-1.5">
                <div className="hidden md:flex items-center space-x-4">
                    <a href="#" className="hover:text-(--hover)">
                        <TbBrandMeta className="h-5 w-5"/>
                    </a>
                    <a href="#" className="hover:text-(--hover)">
                        <IoLogoInstagram className="h-5 w-5"/>
                    </a>
                    <a href="#" className="hover:text-(--hover)">
                        <BsTwitterX className="h-5 w-5"/>
                    </a>
                </div>
                <div className="text-sm text-center grow">
                    <span>We deliver worldwide — Fast and reliable shipping</span>
                </div>
                <div className="text-sm hidden md:block">
                    <a href="tel: +2349022206167" className="hover:text-(--hover)">+(234) 902 220 6167</a>
                </div>
            </div>

        </div>
    )
}

export default Topbar;
