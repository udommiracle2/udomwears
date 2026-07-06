import { RiDeleteBin4Fill } from "react-icons/ri"

const CartContents = () => {
    const cartProducts = [
        {
            productId: 1,
            name: "T-shirt",
            size: "M",
            color: "Red",
            quantity: 3,
            price: 20,
            image: "https://picsum.photos/200?random=1",
        },
        {
            productId: 2,
            name: "Jean",
            size: "XL",
            color: "Black",
            quantity: 1,
            price: 18,
            image: "https://picsum.photos/200?random=2",
        },
    ]
    
    return (
        <div>
            {
                cartProducts.map((product, index) => (
                    <div key={index} className="flex justify-between items-start border-b py-4">
                        <div className="flex items-start">
                            <img src={product.image} alt={product.name} className="w-18 h-20 object-cover rounded" />
                            <div className="pl-3">
                                <h3 className="text-lg">{product.name}</h3>
                                <p className="text-sm ">Size: {product.size} | Color: {product.color}</p>
                                <div className="flex items-center mt-3 gap-3">
                                    <button className="rounded cursor-pointer px-2 border text-xl font-medium hover:text-(--hover)"> + </button>
                                    <span>{product.quantity}</span>
                                    <button className="rounded cursor-pointer px-2 border text-xl font-medium hover:text-(--hover)"> - </button>
                                </div>
                            </div>
                        </div>
                        <p>$ {product.price.toLocaleString()}</p>
                        <button>
                            <RiDeleteBin4Fill className="h-7 w-7 text-red-500"/>
                        </button>
                    </div>
            ))
            }
        </div>
    )
}

export default CartContents