import CoffeeCard from "./CoffeeCard"
import { nanoid } from 'nanoid'
const CoffeProduct = [
    {
        Picture: "/src/assets/coldbrew.jpg",
        ProductName: "Cold Brew",
        price: 4.5,

    },
    {
        Picture: "/src/assets/icedMocha.jpg",
        ProductName: "Iced Mocha",
        price: 5.50,
    },
    {
        Picture: "/src/assets/americano coffee.jpg",
        ProductName: "Americano Coffee",
        price: 3.00,
    },
    {
        Picture: "/src/assets/espresso Coffee.jpg",
        ProductName: "Espresso Coffee",
        price: 2.50,
    },
    {
        Picture: "/src/assets/Coffee.jpg",
        ProductName: "Flat White",
        price: 3,
    },
    {
        Picture: "/src/assets/images.jpg",
        ProductName: "Flat White",
        price: 3.5,
    },
    {
        Picture: "/src/assets/southIndianFilterCofee.jpg",
        ProductName: "South Indian Filter",
        price: 2.50,
    },
    {
        Picture: "/src/assets/coldCoffee.jpg",
        ProductName: "Iced Latte",
        price: 5.00,
    },
]

const NonCoffeeProd = [
    {
        Picture: "/src/assets/hotChocolate.jpg",
        ProductName: "Hot Chocolate",
        price: 3.75,
    },
    {
        Picture: "/src/assets/matchaLatte.jpg",
        ProductName: "Matcha Latte",
        price: 5.00,
    },
    {
        Picture: "/src/assets/thaiTea.jpg",
        ProductName: "Thai Tea",
        price: 4.50,
    },
    {
        Picture: "/src/assets/chailatte.jpg",
        ProductName: "Chai Latte",
        price: 4.50,
    },
    {
        Picture: "/src/assets/herbal tea.jpg",
        ProductName: "Herbal Tea",
        price: 2.50,
    },

]

const Pastries = [
    {
        Picture: "/src/assets/ButterCroissant.jpg",
        ProductName: "Butter Croissant",
        price: 3.25,
    },
    {
        Picture: "/src/assets/almondCroissant.jpg",
        ProductName: "Almond Croissant",
        price: 4.00,
    },
    {
        Picture: "/src/assets/almonddanish.jpg",
        ProductName: "Almond Danish",
        price: 4.25,
    },
    {
        Picture: "/src/assets/cinnamon rolls.jpg",
        ProductName: "Cinnamon Rolls",
        price: 4.25,
    }
]
const Section2 = () => {
    const renderCoffeCard = CoffeProduct.map((coffee) => {
        return <CoffeeCard key={nanoid()} Picture={coffee.Picture} ProductName={coffee.ProductName} price={coffee.price} />
    })

    const renderNonCoffeeCard = NonCoffeeProd.map((nonCoffee) => {
        return <CoffeeCard key={nanoid()} Picture={nonCoffee.Picture} ProductName={nonCoffee.ProductName} price={nonCoffee.price} />
    })

    const renderPastries = Pastries.map((pastry) => {
        return <CoffeeCard key={nanoid()} Picture={pastry.Picture} ProductName={pastry.ProductName} price={pastry.price} />
    })
    return (
        <>
            <div className="p-3 dark:bg-bg-dark-big dark:text-bg-light h-screen w-full bg-white overflow-y-auto">
                <h1 className="text-4xl text-[#343434] dark:text-bg-light font-semibold font-['Sevillana',cursive] ">Menu</h1>
                {/* Coffee related */}

                <h1 className="text-2xl bg-BgSidebar text-SidebarText md:px-10 rounded-lg px-5 lg:px-10 mt-10 font-semibold font-['serif']">Coffee</h1>
                <div className="grid mt-5 shrink-0 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {renderCoffeCard}
                </div>
                <hr className="h-0.5 mt-5 w-full bg-[#b4b4b4] border border-[#b4b4b4] " />

                {/* Non coffee related */}
                <h1 className="text-2xl bg-BgSidebar text-SidebarText md:px-10 rounded-lg px-5 lg:px-10 mt-10 font-semibold font-['serif']">Non-Coffee</h1>
                <div className="grid mt-5 shrink-0 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {renderNonCoffeeCard}
                </div>
                <hr className="h-0.5 mt-5 w-full bg-[#b4b4b4] border border-[#b4b4b4] " />

                {/*Pastries*/}
                <h1 className="text-2xl bg-BgSidebar text-SidebarText md:px-10 rounded-lg px-5 lg:px-10 mt-10 font-semibold font-['serif']">Pastries</h1>
                <div className="grid mt-5 shrink-0 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {renderPastries}
                </div>

            </div>
        </>
    )
}

export default Section2
