import "./style.css";
import { useState } from "react";
import { FaHome } from "react-icons/fa";
import { BsFillSignIntersectionFill } from "react-icons/bs";
import { IoIosContact } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { BsLayoutSidebarReverse } from "react-icons/bs";
import { Link } from "react-router-dom";
import { FiCoffee } from "react-icons/fi";
const Navbar = () => {
    const [isNavOpen, setNavOpen] = useState<boolean>(false);
    return (
        <>
            <div className={`md:flex-col dark:text-bg-light dark:bg-bg-dark transform py-5 transition-all duration-150 ease-in-out border-r border-r-[#333333] md:h-screen ${isNavOpen ? "md:w-60" : "md:w-20"} md:justify-start md:gap-4 md:bg-BgSidebar p-3 flex items-center justify-between`}>
                <BsLayoutSidebarReverse onClick={() => {
                    setNavOpen(!isNavOpen);
                }} className="h-5 w-5 cursor-pointer hidden md:flex" color="white" />
                <div className="brannd text-BgSidebar md:text-SidebarText">
                    <h1 className="text-2xl flex dark:text-bg-light items-center font-semibold gap-1  font-['Sevillana',cursive]"><FiCoffee title="Coffee cape" className="dark:text-bg-light" />{isNavOpen ? "Coffee Cape" : ""}</h1>
                </div>
                <div onClick={() => {
                    setNavOpen(!isNavOpen);
                }} className="flex md:hidden flex-col gap-1">
                    <span className={`h-0.5 transform dark:bg-bg-light transition-all duration-200 ease-in-out w-6 ${isNavOpen ? "translate-y-2 rotate-45" : ""} bg-BgSidebar`}></span>
                    <span className={`h-0.5 transform dark:bg-bg-light transition-all duration-200 ease-in-out w-6 ${isNavOpen ? "hidden" : ""} bg-BgSidebar`}></span>
                    <span className={`h-0.5 transform dark:bg-bg-light transition-all duration-200 ease-in-out w-6 ${isNavOpen ? "translate-y-0 -rotate-45" : ""} bg-BgSidebar`}></span>
                </div>

                <ul className="md:flex hidden w-full   font-['Sevillana',cursive] text-2xl text-SidebarText flex-col text-md gap-2">
                    <Link to="/"><li className="p-2 cursor-pointer flex items-center justify-center transform transition-all duration-150 ease-in-out text-center bg-SideBarTextBg dark:bg-[#8f0c0c] hover:bg-[#af1d1d] w-full rounded-2xl">
                        <FaHome title="Home" className={`h-5 w-5 ${isNavOpen ? "mr-2" : ""}`} />
                        {isNavOpen ? <span>Home</span> : <></>}

                    </li></Link>
                    <Link to="/Menu"><li className="p-2  cursor-pointer flex items-center justify-center transform transition-all duration-150 ease-in-out text-center bg-SideBarTextBg  dark:bg-[#8f0c0c] hover:bg-[#af1d1d] w-full rounded-2xl">
                        <BsFillSignIntersectionFill title="Menu" className={`h-5 w-5 ${isNavOpen ? "mr-2" : ""}`} />
                        {isNavOpen ? <span>Menu</span> : ""}
                    </li></Link>
                    <Link to="/Contact"><li className="p-2  cursor-pointer flex items-center justify-center transform transition-all duration-150 ease-in-out text-center bg-SideBarTextBg  dark:bg-[#8f0c0c] hover:bg-[#af1d1d] w-full rounded-2xl">
                        < IoIosContact title="Contact" className={`h-5 w-5 ${isNavOpen ? "mr-2" : ""}`} />
                        {isNavOpen ? <span>Contact</span> : ""}
                    </li></Link>
                    <Link to="/Settings"><li className="p-2  cursor-pointer flex items-center justify-center transform transition-all duration-150 ease-in-out text-center bg-SideBarTextBg  dark:bg-[#8f0c0c] hover:bg-[#af1d1d] w-full rounded-2xl">
                        <IoMdSettings title="Settings" className={`h-5 w-5 ${isNavOpen ? "mr-2" : ""}`} />
                        {isNavOpen ? <span>Settings</span> : ""}
                    </li></Link>
                </ul>
            </div>
            {/* Mobile Device */}
            <div className={`flex md:hidden dark:bg-bg-dark z-1001 flex-col transform transition-all duration-150 ease-in-out w-full absolute top-15 ${isNavOpen ? "left-0" : "-left-full"} gap-2 p-2 dark:bg-[#8f0c0c]  bg-BgSidebar text-SidebarText`}>
                <h1 className="p-3 cursor-pointer hover:bg-SideBarTextBg rounded-xl transform transition-all duration-100"><Link to="/">Home</Link></h1>
                <h1 className="p-3 cursor-pointer hover:bg-SideBarTextBg rounded-xl transform transition-all duration-100"><Link to="/Menu">Menu</Link></h1>
                <h1 className="p-3 cursor-pointer hover:bg-SideBarTextBg rounded-xl transform transition-all duration-100"><Link to="/Contact">Contact</Link></h1>
                <h1 className="p-3 cursor-pointer hover:bg-SideBarTextBg rounded-xl transform transition-all duration-100"><Link to="/Settings">Settings</Link></h1>
            </div>
        </>
    )
}

export default Navbar
