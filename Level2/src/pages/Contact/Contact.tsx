import { Button } from "flowbite-react"
const Contact = () => {
    return (
        <div className="p-2 overflow-y-auto h-screen flex flex-col gap-2 items-center justify-start">
            <div className="p-2 flex flex-col gap-3">
                <h1 className="text-xl font-semibold">Thanks to Connect with us.</h1>
                <p>This app is basically about coffee & at all plese try or order some coffee if you wants to or not . </p>
            </div>
            <div className="flex items-center justify-center">
                <div className="p-3 py-5 px-10 bg-white border border-[#ddd] rounded-3xl shadow-[0px_0px_10px_rgba(0,0,0,0.5)]">
                    <h1 className="text-2xl font-semibold py-2">Contact us</h1>
                    <form className="flex flex-col gap-2 " >
                        <label className="flex flex-col gap-1" htmlFor="name">
                            <span className="font-semibold">Name</span>
                            <input required className="border border-[#ddd] rounded-xl" type="text" placeholder="Enter your Name" />
                        </label>
                        <label className="flex flex-col gap-1" htmlFor="name">
                            <span className="font-semibold">Email Address</span>
                            <input required className="border border-[#ddd] rounded-xl" type="text" placeholder="Enter your email address" />
                        </label>
                        <label className="flex flex-col gap-1" htmlFor="name">
                            <span className="font-semibold">Phone number</span>
                            <input required className="border border-[#ddd] rounded-xl" type="number" placeholder="Enter your mobile no." />
                        </label>
                        <Button color="red" className="mt-5 cursor-pointer bg-linear-to-br from-[#710014] to-[#bc0e0e]" type="submit">Submit</Button>
                    </form>
                </div>

            </div>
        </div>
    )
}

export default Contact
