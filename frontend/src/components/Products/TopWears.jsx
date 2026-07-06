import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "Product 1",
        price: 80,
        img: [{ src: "/src/womentopwears_img/pexels-amirali-shaghaghi-479660570-30769556.jpg" }]
    },
    {
        id: 2,
        name: "Product 2",
        price: 70,
        img: [{ src: "/src/womentopwears_img/pexels-elif-s-986907269-31113247.jpg" }]
    },
    {
        id: 3,
        name: "Product 3",
        price: 88,
        img: [{ src: "/src/womentopwears_img/pexels-esra-salturk-1165434438-38264771.jpg" }]
    },
    {
        id: 4,
        name: "Product 4",
        price: 100,
        img: [{ src: "/src/womentopwears_img/pexels-merandnur-31900711.jpg" }]
    },
    {
        id: 5,
        name: "Product 5",
        price: 80,
        img: [{ src: "/src/womentopwears_img/pexels-amirali-shaghaghi-479660570-30769562.jpg" }]
    },
    {
        id: 6,
        name: "Product 6",
        price: 70,
        img: [{ src: "/src/womentopwears_img/pexels-mertcoskunraw-33401554.jpg" }]
    },
    {
        id: 7,
        name: "Product 7",
        price: 95,
        img: [{ src: "/src/womentopwears_img/pexels-samuel_-photography-2156060928-34929083.jpg" }]
    },
    {
        id: 8,
        name: "Product 8",
        price: 100,
        img: [{ src: "/src/womentopwears_img/pexels-tima-miroshnichenko-7202800.jpg" }]
    },
]

const TopWears = () => {

    return (
        <div className="container mx-auto px-4 py-18">
            <h2 className="text-3xl text-center font-bold mb-8">
                Top Wears for Women
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/products/${product.id}`}
                        className="block group hover:shadow-md transition-shadow rounded-lg overflow-hidden"
                    >

                        <div className="bg-(--beige) p-4 flex flex-col h-full justify-between">
                            <div className="w-full aspect-square mb-3 overflow-hidden rounded-lg">
                                <img
                                    src={product.img[0].src}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-1 text-gray-600">{product.name}</h3>
                                <p className="text-(--black) font-semibold text-sm tracking-tighter">
                                    ${product.price}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default TopWears;
