import CoffeeCard from "./CoffeeCard"

const CoffeProduct = [
    {
        Picture: "/src/assets/Coffee.jpg",
        ProductName: "Flat White",
        price: 19,
    },
    {
        Picture: "/src/assets/images.jpg",
        ProductName: "Flat White",
        price: 10,
    },
    {
        Picture: "/src/assets/southIndianFilterCofee.jpg",
        ProductName: "Cold Coffee",
        price: 29,
    },
    {
        Picture: "/src/assets/coldCoffee.jpg",
        ProductName: "Cold Coffee",
        price: 29,
    },
]

const Section2 = () => {
    const renderCoffeCard = CoffeProduct.map((coffee) => {
        return <CoffeeCard Picture={coffee.Picture} ProductName={coffee.ProductName} price={coffee.price} />
    })
    return (
        <div className="p-3 h-screen w-full bg-[linear-gradient(to_right,#FFFDF9,#F7EBE1)] overflow-y-auto">
            <h1 className="text-3xl font-['serif']">Price of Coffee</h1>
            <div className="grid mt-5 shrink-0 grid-cols-3 md:grid-cols-5 gap-2">
                {renderCoffeCard}
            </div>
        </div>
    )
}

export default Section2
