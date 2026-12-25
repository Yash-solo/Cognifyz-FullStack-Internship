import "../../App.css"
import { useState } from "react";
const Settings = () => {
    const [isDarkMode, setDarkMode] = useState<boolean>(false);

    const handleDarkMode = () => {
        if (!isDarkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("DarkMode", "Yes")

        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("DarkMode", "no")

        }
    }
    return (
        <>
            <div className="w-full p-2 dark:bg-bg-dark-big">
                <div className="w-full border-b border-b-[#ddd] p-3 flex items-center justify-around">
                    <h1 className="text-2xl dark:text-bg-light font-serif">Mode</h1>
                    <button onClick={() => {
                        setDarkMode(!isDarkMode);
                        handleDarkMode();
                    }} className="bg-[#9b0f0f] text-bg-light font-serif rounded-2xl cursor-pointer dark:bg-bg-light dark:text-bg-dark p-2">{localStorage.getItem("DarkMode") === "Yes" ? "Light Mode" : "Dark Mode"}</button>
                </div>
            </div>
        </>
    )
}

export default Settings
