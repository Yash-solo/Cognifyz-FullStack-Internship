import { Button } from 'flowbite-react'
const ContactCard = () => {
    return (
        <div className="p-3 dark:bg-bg-dark dark:text-bg-light py-5 lg:scale-120 px-10 bg-white border font-[cursive] border-[#ddd] rounded-3xl shadow-[0px_0px_10px_rgba(0,0,0,0.5)]">
            <h1 className="text-2xl font-semibold text-[#181818] dark:text-bg-light py-2">Contact us</h1>
            <form className="flex flex-col gap-2 " >
                <label className="flex flex-col gap-1" htmlFor="name">
                    <span className="font-semibold">Name</span>
                    <input required className="dark:text-black border border-[#ddd] rounded-xl" type="text" placeholder="Enter your Name" />
                </label>
                <label className="flex flex-col gap-1" htmlFor="name">
                    <span className="font-semibold">Email Address</span>
                    <input required className="border dark:text-black border-[#ddd] rounded-xl" type="text" placeholder="Enter your email address" />
                </label>
                <label className="flex flex-col gap-1" htmlFor="name">
                    <span className="font-semibold">Phone number</span>
                    <input required className="border dark:text-black border-[#ddd] rounded-xl" type="number" placeholder="Enter your mobile no." />
                </label>
                <Button color="red" className="mt-5 cursor-pointer bg-linear-to-br from-[#710014] to-[#bc0e0e]" type="submit">Submit</Button>
            </form>
        </div>
    )
}

export default ContactCard
