import ContactCard from "./ContactCard"
const Contact = () => {
    return (
        <div className="p-2 w-full bg-[linear-gradient(to_right,#FFFDF9,#F7EBE1)] overflow-y-auto h-screen flex flex-col gap-2 items-center justify-center">

            <div className="flex flex-col gap-10 border-2 shadow-[0px_0px_10px_rgba(0,0,0,0.7)] border-[#ddd] lg:max-w-240 md:max-w-140 md:p-15 lg:flex-row p-3 rounded-2xl bg-[#4c0000]">
                <div className="text-SidebarText flex flex-col gap-2 ">
                    <h1 className="font-['Sevillana',cursive] lg:text-4xl text-3xl">Welcome to Contact Page</h1>
                    <p className="text-xl text-SidebarText">thanks to see our shop page If you wants to make any query about room or cafe order at all you can fill this form as soon as you can .</p>
                    <img className="h-70 w-70 lg:flex hidden rounded-2xl" src="/src/assets/Cafe.jpg" alt="" />
                </div>
                <ContactCard />
            </div>
        </div>
    )
}

export default Contact
