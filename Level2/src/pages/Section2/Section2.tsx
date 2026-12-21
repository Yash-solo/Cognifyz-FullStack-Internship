

const Section2 = () => {
    return (
        <div className="p-3 h-screen overflow-y-auto">
            <h1 className="text-3xl font-['serif']">Price of Coffee</h1>
            <div className="grid mt-5 shrink-0 grid-cols-3 md:grid-cols-5 gap-2">
                <div className="flex cursor-pointer  hover:scale-102 transform transition-all duration-150 flex-col shadow-[0px_0px_10px_rgba(0,0,0,0.5)] border border-[#ddd] rounded-2xl overflow-hidden gap-1">
                    <img className="h-40 w-50 object-cover" src="/src/assets/Coffee.jpg" alt="" />
                    <div className="flex py-1 font-serif justify-between md:flex-row flex-col px-2">
                        <div className="flex flex-col">
                            <h1 className="text-md md:text-lg">Flat White</h1>
                            <p className="text-sm">Method</p>
                        </div>
                        <h1>19 $</h1>
                    </div>
                </div>

                <div className="flex flex-col transform transition-all duration-150 hover:scale-102 cursor-pointer shadow-[0px_0px_10px_rgba(0,0,0,0.5)] border border-[#ddd] rounded-2xl overflow-hidden gap-1">
                    <img className="h-40 w-50 object-cover" src="/src/assets/images.jpg" alt="" />
                    <div className="flex py-1 font-serif justify-between flex-col md:flex-row px-2">
                        <div className="flex flex-col">
                            <h1 className="text-lg">Flat white</h1>
                            <p className="text-sm">Method </p>
                        </div>
                        <h1>10 $</h1>
                    </div>
                </div>

                <div className="flex flex-col hover:scale-102 transform transition-all duration-150 shadow-[0px_0px_10px_rgba(0,0,0,0.5)] border border-[#ddd] rounded-2xl overflow-hidden gap-1">
                    <img className="h-40 w-50 object-cover" src="/src/assets/southIndianFilterCofee.jpg" alt="" />
                    <div className="flex py-1 font-serif justify-between flex-col md:flex-row px-2">
                        <div className="flex flex-col">
                            <h1 className="text-lg">Cold Coffee</h1>
                            <p className="text-sm">Method </p>
                        </div>
                        <h1>29 $</h1>
                    </div>
                </div>

                <div className="flex flex-col hover:scale-102 transform transition-all duration-150 shadow-[0px_0px_10px_rgba(0,0,0,0.5)] border border-[#ddd] rounded-2xl overflow-hidden gap-1">
                    <img className="h-40 w-50 object-cover" src="/src/assets/coldCoffee.jpg" alt="" />
                    <div className="flex py-1 font-serif justify-between flex-col md:flex-row px-2">
                        <div className="flex flex-col">
                            <h1 className="text-lg">Cold Coffee</h1>
                            <p className="text-sm">Method </p>
                        </div>
                        <h1>29 $</h1>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Section2
