interface propsData {
    Picture: string,
    ProductName: string,
    price: number,
}
const CoffeeCard = (props: propsData) => {
    return (
        <div className="flex cursor-pointer dark:text-bg-light dark:bg-bg-dark-big hover:scale-102 transform transition-all duration-150 flex-col shadow-[0px_0px_10px_rgba(0,0,0,0.5)] border border-[#ddd] rounded-2xl overflow-hidden gap-1">
            <img className="h-40 w-full object-cover" src={props.Picture} alt={props.ProductName} />
            <div className="flex py-1 font-serif justify-between md:flex-row flex-col px-2">
                <div className="flex flex-col">
                    <h1 className="text-md md:text-lg">{props.ProductName}</h1>
                    <p className="text-sm">Method</p>
                </div>
                <h1>{props.price} $</h1>
            </div>
        </div>
    )
}

export default CoffeeCard
