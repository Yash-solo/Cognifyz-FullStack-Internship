import HomeCoffee from "/src/assets/undraw_morning-news_h9nz.svg";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, Legend, Tooltip, CartesianGrid } from "recharts";
import { Button, Badge } from "flowbite-react";
import { FaChevronCircleRight } from "react-icons/fa";
import { FaChevronCircleLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiCoffee } from "react-icons/fi";
import { useRef } from "react";
const data = [
    {
        month: "Jul",
        sales: 1500,
        profit: 5000,
    },
    {
        month: "Aug",
        sales: 1000,
        profit: 3000,
    },
    {
        month: "Sep",
        sales: 4000,
        profit: 9000,

    },
    {
        month: "Oct",
        sales: 2000,
        profit: 4000,

    },
    {
        month: "Nov",
        sales: 1000,
        profit: 2000,

    },
    {
        month: "Dec",
        profit: 2000,
        sales: 4000,
    }
]
const data2 = [
    {
        month: "Jul",
        Revenue: 15000,
        profit: 5000,
        fill: "#a3a3a3"
    },
    {
        month: "Aug",
        Revenue: 10000,
        profit: 5000,
        fill: "#a36c6c",
    },
    {
        month: "Sep",
        Revenue: 40000,
        profit: 12000,

    },
    {
        month: "Oct",
        Revenue: 20000,
        profit: 6000,

    },
    {
        month: "Nov",
        Revenue: 10000,
        profit: 3000,

    },
    {
        month: "Dec",
        Revenue: 20000,
        profit: 14000,
        fill: "#f55353"
    }
]
const data3 = [
    {
        month: "Jul",
        customers: 283,
        Orders: 500,
    },
    {
        month: "Aug",
        customers: 300,
        Orders: 550,
    },
    {
        month: "Sep",
        customers: 150,
        Orders: 500,
    },
    {
        month: "Oct",
        customers: 252,
        Orders: 400,
    },
    {
        month: "Sep",
        customers: 183,
        Orders: 520,
    },
    {
        month: "Nov",
        customers: 223,
        Orders: 490,
    },
    {
        month: "Dec",
        customers: 383,
        Orders: 331,
    }
]

const Home = () => {
    const [count, setCount] = useState<number>(0);
    const ref = useRef<HTMLDivElement | null>(null);
    const ref2 = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();
    function scrollEvent(ref: React.RefObject<HTMLDivElement | null>, num: number) {
        if (ref.current) {
            ref.current.scrollBy({
                left: num,
                behavior: "smooth"
            })
        }
    }

    const handleLeftScroll = (ref: React.RefObject<HTMLDivElement | null>) => {
        scrollEvent(ref, -100);
    }


    const handleRightScroll = (ref: React.RefObject<HTMLDivElement | null>) => {
        scrollEvent(ref, 100);
    }


    return (
        <>
            <div className="relative  bg-white dark:bg-bg-dark-big  h-screen w-full dark:text-bg-light overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <div className="absolute h-30 w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#710014" fill-opacity="1" d="M0,288L40,245.3C80,203,160,117,240,90.7C320,64,400,96,480,101.3C560,107,640,85,720,106.7C800,128,880,192,960,181.3C1040,171,1120,85,1200,53.3C1280,21,1360,43,1400,53.3L1440,64L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"></path></svg>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-center p-5 gap-2">
                    <div className="p-2 py-5 md:py-10 lg:py-28 border-dashed rounded-2xl flex items-center justify-center border-4 border-[#ddd] gap-5 flex-col z-1000 w-full md:max-w-[50%]">
                        <h1 className="text-3xl w-full md:text-5xl text-BgSidebar dark:text-bg-light text-center font-['Sevillana',cursive]">Coffee is a language in itself."</h1>
                        <h1 className="text-3xl w-full md:text-5xl text-BgSidebar dark:text-bg-light text-center font-['Sevillana',cursive]"> — Jackie Chan</h1>
                        <Button onClick={() => {
                            setCount(count + 1);
                        }} color="red" className="bg-linear-to-br flex cursor-pointer gap-2 from-red-900 via-red-700 to-red-500">Count Your Coffee
                            <Badge color="white" className="rounded-2xl bg-[#ddd] text-black">{count}</Badge>
                        </Button>
                    </div>
                    <img className="h-40 lg:h-60 z-1000" src={HomeCoffee} alt="homecoffee" />
                </div>
                <hr className="h-0.5 w-full bg-[#ddd] border border-[#ddd]" />
                <h1 className="p-2 text-2xl  font-['Sevillana',cursive] ">Cafe's running improvments in last months</h1>
                <div className="flex flex-col md:grid lg:grid-cols-3 lg:gap-2 md:grid-cols-2 md:gap-1 gap-2 items-center justify-center">

                    <div className="w-full h-auto p-3 md:px-2 px-10">
                        <LineChart className="h-60 w-full" responsive data={data}>
                            <Line dataKey={"sales"} />

                            <Line stroke={"#710014"} dataKey={"profit"} />
                            <CartesianGrid />
                            <XAxis<string> dataKey={"month"} />
                            <Tooltip />
                            <Legend />
                            <YAxis<number> />
                        </LineChart>
                    </div>
                    <div className="w-full h-auto p-3 md:px-2 px-10">
                        <BarChart responsive className="h-50 w-full" data={data2}>
                            <XAxis dataKey={"month"} />
                            <YAxis dataKey={"Revenue"} />
                            <CartesianGrid />
                            <Tooltip />
                            <Legend />
                            <Bar fill={"#710014"} dataKey={"profit"} />
                            <Bar fill={"#210903"} dataKey={"Revenue"} />
                        </BarChart>
                    </div>
                    <div className="w-full h-auto p-3 md:px-2 px-10">
                        <AreaChart className="w-full h-60" margin={{ top: 10, right: 20, left: 0, bottom: 0 }} responsive data={data3}>
                            <XAxis dataKey={"month"} />
                            <YAxis dataKey={"Orders"} />
                            <Tooltip />
                            <CartesianGrid />
                            <Area fill={"#ff0505"} dataKey={"Orders"} />
                            <Area fill={"#710014"} dataKey={"customers"} />
                            <Legend />
                        </AreaChart>
                    </div>
                </div>



                <h1 className="px-5 py-5 text-3xl  font-['Sevillana',cursive]">Another Best Cafe results near you</h1>
                <div className="relative">
                    <div ref={ref} className=" flex py-5 [&::-webkit-scrollbar]:hidden p-2 overflow-x-auto md:flex-row gap-5 items-center justify-start px-10">
                        <div onClick={() => handleLeftScroll(ref)} className={`hidden lg:flex absolute  left-0 bg-bg-light  text-bg-dark h-7 w-7 rounded-[50%] dark:bg-bg-dark-big dark:text-bg-light`}>
                            <FaChevronCircleLeft className="h-full w-full" />
                        </div>
                        <div onClick={() => handleRightScroll(ref)} className={`hidden lg:flex absolute right-0 bg-bg-light text-bg-dark h-7 w-7 rounded-[50%] dark:bg-bg-dark-big dark:text-bg-light`}>
                            <FaChevronCircleRight className="h-full w-full" />
                        </div>
                        <div className="h-55  shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border dark:bg-bg-dark-big border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full object-fit rounded-2xl" src="/src/assets/cafe1.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe1</h1>
                            <p>Address of Cafe 1</p>
                        </div>
                        <div className="h-55 dark:bg-bg-dark-big shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full object-fit rounded-2xl" src="/src/assets/LaroseeCafe.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe2</h1>
                            <p>Address of Cafe 2</p>
                        </div>
                        <div className="h-55 dark:bg-bg-dark-big shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full object-fit rounded-2xl" src="/src/assets/LaroseeCafe.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe2</h1>
                            <p>Address of Cafe 2</p>
                        </div>
                        <div className="h-55 dark:bg-bg-dark-big shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full max-h-35 object-cover rounded-2xl" src="/src/assets/cafe3.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe3</h1>
                            <p>Address of Cafe 3</p>
                        </div>
                        <div className="h-55 dark:bg-bg-dark-big shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full max-h-35 object-cover rounded-2xl" src="/src/assets/cafe4.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe4</h1>
                            <p>Address of Cafe 4</p>
                        </div>
                        <div className="h-55 dark:bg-bg-dark-big shrink-0 w-50 bg-SidebarText p-2 rounded-3xl border border-[#ddd] shadow-[0px_0px_10px_#ddd]">
                            <img className="w-full max-h-35 object-cover rounded-2xl" src="/src/assets/cafe5.jpg" alt="" />
                            <h1 className="text-xl pt-2 font-semibold">Cafe5</h1>
                            <p>Address of Cafe 5</p>
                        </div>
                    </div>
                </div>
                <h1 className="px-5 py-3 text-3xl font-['Sevillana',cursive]">How Customer believe on us</h1>
                <div ref={ref2} className="flex px-7 dark:text-bg-dark-big p-2 [&::-webkit-scrollbar]:hidden md:px-8 overflow-x-auto gap-2 items-center justify-start">
                    <div onClick={() => handleLeftScroll(ref2)} className={`hidden lg:flex absolute  left-0 bg-bg-light  text-bg-dark h-7 w-7 rounded-[50%] dark:bg-bg-dark-big dark:text-bg-light`}>
                        <FaChevronCircleLeft className="h-full w-full" />
                    </div>
                    <div onClick={() => handleRightScroll(ref2)} className={`hidden lg:flex absolute right-0 bg-bg-light text-bg-dark h-7 w-7 rounded-[50%] dark:bg-bg-dark-big dark:text-bg-light`}>
                        <FaChevronCircleRight className="h-full w-full" />
                    </div>
                    <div className="shrink-0 p-2 max-w-65 rounded-3xl bg-linear-to-r from-red-800 to-red-600">
                        <div className="p-2 bg-white rounded-3xl">
                            <img className="h-10 w-10 bg-gray-500 rounded-[50%]" src="/src/assets/spidyDp.jpg" alt="" />
                            <h1>This is really a great indian Cafe</h1>
                            <p>⭐4.5</p>
                        </div>
                    </div>
                    <div className="shrink-0 p-2 max-w-65 rounded-3xl bg-linear-to-r from-red-800 to-red-600">
                        <div className="p-2 bg-white rounded-3xl">
                            <img className="h-10 w-10 bg-gray-500 rounded-[50%]" src="/src/assets/spidyDp.jpg" alt="" />
                            <h1>This is really a great indian Cafe</h1>
                            <p>⭐4.5</p>
                        </div>
                    </div>
                    <div className="shrink-0 p-2 max-w-65 rounded-3xl bg-linear-to-r from-red-800 to-red-600">
                        <div className="p-2 bg-white rounded-3xl">
                            <img className="h-10 w-10 bg-gray-500 rounded-[50%]" src="/src/assets/spidyDp.jpg" alt="" />
                            <h1>This is really a great indian Cafe</h1>
                            <p>⭐4.5</p>
                        </div>
                    </div>
                    <div className="shrink-0 p-2 max-w-65 rounded-3xl bg-linear-to-r from-red-800 to-red-600">
                        <div className="p-2 bg-white rounded-3xl">
                            <img className="h-10 w-10 bg-gray-500 rounded-[50%]" src="/src/assets/spidyDp.jpg" alt="" />
                            <h1>This is really a great indian Cafe</h1>
                            <p>⭐4.5</p>
                        </div>
                    </div>
                    <div className="shrink-0 p-2 max-w-65 rounded-3xl bg-linear-to-r from-red-800 to-red-600">
                        <div className="p-2 bg-white rounded-3xl">
                            <img className="h-10 w-10 bg-gray-500 rounded-[50%]" src="/src/assets/spidyDp.jpg" alt="" />
                            <h1>This is really a great indian Cafe</h1>
                            <p>⭐4.5</p>
                        </div>
                    </div>
                </div>
                <footer className="py-15 gap-10 text-bg-light px-10 lg:px-25 lg:flex items-center justify-around bg-SideBarTextBg">
                    <h1 className="text-3xl  font-['Sevillana',cursive] flex px-2 items-center">
                        < FiCoffee className="mr-1" />
                        Coffee Cape
                    </h1>
                    <div className="grid  grid-cols-3 gap-10">
                        <div className="flex flex-col gap-1">
                            <a className="cursor-pointer" onClick={() => {
                                navigate("/")
                            }} >Home</a>

                            <a className="cursor-pointer" onClick={() => {
                                navigate("/Contact")
                            }}>Contact</a>

                            <a className="cursor-pointer" onClick={() => {
                                navigate("/ReserveSeat")
                            }} >Reserve Seat</a>

                            <a className="cursor-pointer" onClick={() => {
                                navigate("/Menu")
                            }}>Menu</a>

                            <a className="cursor-pointer" onClick={() => {
                                navigate("/Settings");
                            }}>Settings</a>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1>Facebook page</h1>
                            <h1>instagram page</h1>
                            <h1>whatsup group</h1>
                            <h1>Telegram group</h1>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1>Amazon</h1>
                            <h1>Linkdln</h1>
                            <h1>Website2</h1>
                            <h1>Tiktok</h1>
                        </div>
                    </div>
                </footer>
            </div>
        </>

    )
}

export default Home
