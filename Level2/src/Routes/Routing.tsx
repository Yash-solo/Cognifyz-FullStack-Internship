import { Routes, Route } from "react-router-dom"
import Home from "../pages/HomePage/Home"
import Section2 from "../pages/Section2/Section2"
import Contact from "../pages/Contact/Contact"
import Settings from "../pages/Settings/Settings"

const Routing = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Section2" element={<Section2 />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Settings" element={<Settings />} />
        </Routes>
    )
}

export default Routing
