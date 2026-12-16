import '../App.css'
import { useState } from 'react';
import sidebar from "../assets/sidebar.png"
import ArtPng from "../assets/art.png"
const Navbar = () => {
    const [isSideBar, setSidebar] = useState<boolean>(false);
    const handleClick = () => {
        setSidebar(!isSideBar);
    }
    return (
        <>
            <span className="lg:hidden flex" onClick={handleClick}>
                <img onClick={handleClick} className="object-cover h-5 w-5" src={sidebar} />
            </span>
            <div className={`h-screen p-5 fixed ${isSideBar ? "" : "-left-full"} lg:static transition-all border-r border-r-[#a5a5a5] transform duration-150 ease-in-out ${isSideBar ? "w-70" : "w-16"} flex flex-col gap-4 bg-BgSidebar `}>
                <div className='flex items-center justify-start cursor-e-resize  gap-2'>
                    <div className='w-8 h- rounded-2xl'>
                        <img onClick={handleClick} className="object-cover" src={sidebar} />
                    </div>
                    {isSideBar ? <span className='text-lg'>Option1</span> : ""}
                </div>
                <div className='flex items-center justify-start cursor-e-resize  gap-2'>
                    <div className='w-8 h-8 '>
                        <img onClick={handleClick} className="object-cover" src={ArtPng} />
                    </div>
                    {isSideBar ? <span className='text-lg'>Custom Artworks</span> : ""}
                </div>
            </div>
        </>
    )
}

export default Navbar
