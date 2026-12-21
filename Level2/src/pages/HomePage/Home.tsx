import HomeCoffee from "/src/assets/undraw_morning-news_h9nz.svg";
import { AreaChart, PieChart, Pie, BarChart, Bar, Area, ResponsiveContainer, XAxis, Tooltip, Line, YAxis, CartesianGrid } from "recharts";
import { Button, Badge } from "flowbite-react";
import { useState } from "react";

const data = [
    {
        month: "Jul",
        sales: 1500,
    },
    {
        month: "Aug",
        sales: 1000,
    },
    {
        month: "Sep",
        sales: 4000,
    },
    {
        month: "Oct",
        sales: 2000,
    },
    {
        month: "Nov",
        sales: 1000,
    },
    {
        month: "Dec",
        sales: 1000,
    }
]
const data2 = [
    {
        "month": "Dec",
        sales: 2000,
    },
    {
        "month": "Jan",
        sales: 2000,
    },
    {
        "month": "Feb",
        sales: 2300,
    },
    {
        "month": "Mar",
        sales: 300,
    },
    {
        "month": "Apr",
        sales: 10000,
    }
]


const Home = () => {
    const [count, setCount] = useState<number>(0);

    return (
        <>
            <div className="relative h-screen w-full overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <div className="absolute h-30 w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#710014" fill-opacity="1" d="M0,288L40,245.3C80,203,160,117,240,90.7C320,64,400,96,480,101.3C560,107,640,85,720,106.7C800,128,880,192,960,181.3C1040,171,1120,85,1200,53.3C1280,21,1360,43,1400,53.3L1440,64L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"></path></svg>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-center p-5 gap-2">
                    <div className="p-2 py-5 md:py-10 lg:py-28 border-dashed rounded-2xl flex items-center justify-center border-4 border-[#ddd] gap-5 flex-col z-1000 w-full md:max-w-[50%]">
                        <h1 className="text-3xl w-full md:text-5xl text-BgSidebar text-center font-['Sevillana',cursive]">Coffee is a language in itself."</h1>
                        <h1 className="text-3xl w-full md:text-5xl text-BgSidebar text-center font-['Sevillana',cursive]"> — Jackie Chan</h1>
                        <Button onClick={() => {
                            setCount(count + 1);
                        }} color="red" className="bg-linear-to-br flex cursor-pointer gap-2 from-red-900 via-red-700 to-red-500">Count Your Coffee
                            <Badge color="white" className="rounded-2xl bg-[#ddd] text-black">{count}</Badge>
                        </Button>
                    </div>
                    <img className="w-100 h-90 z-1000" src={HomeCoffee} alt="homecoffee" />
                </div>
                <hr className="h-0.5 w-full bg-[#ddd] border border-[#ddd]" />
                <h1 className="p-2 text-xl font-semibold">Coffee Revenue in last 3 months</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2">
                    <div className=" h-50 w-80  rounded-2xl">
                        <ResponsiveContainer height="100%" width="100%">
                            <AreaChart data={data}>
                                <CartesianGrid />
                                <Line dataKey={"sales"} type={"monotone"} />
                                <XAxis dataKey={"month"} />
                                <YAxis />
                                <Tooltip />
                                <Area dataKey={"sales"} type="monotone" fill={"none"} stroke="none" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="h-50 w-80 bg-white">
                        <ResponsiveContainer height="100%" width="100%">
                            <BarChart data={data2}>
                                <CartesianGrid />
                                <Line dataKey="sales" />
                                <XAxis dataKey={"month"} />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey={"sales"} type="monotone" fill={"#710014"} stroke={"#ddd"} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="h-50 w-80 bg-white">
                        <ResponsiveContainer height="100%" width="100%">
                            <PieChart data={data2}>
                                <Pie dataKey={"sales"} label type="monotone" fill={"#710019"} stroke={"#ddd"} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </>

    )
}

export default Home
