// import React from 'react'



// const selectedProduct = {
//     name: "Denim Skirt",
//     price: 70,
//     originalPrice: 100,
//     size: ["S", "M", "L", "XL"],
//     color: ["White", "Black"],
//     desc: "This is a stylish Jean skirt for any event",
//     images: [
//         {
//             src: "/src/img/elise-wilcox-4aQMAif1ZKk-unsplash.jpg",
//             alt: "Denim Skirt 1",
//         },
//         {
//             src: "/src/img/elise-wilcox-Gq8iMflhBxY-unsplash.jpg",
//             alt: "Denim Skirt 2",
//         },
//         {
//             src: "/src/img/elise-wilcox-XbsZoc7TLtk-unsplash.jpg",
//             alt: "Denim Skirt 3",
//         },
//         {
//             src: "/src/img/elise-wilcox-zNM61z9RZMA-unsplash.jpg",
//             alt: "Denim Skirt 4",
//         },
//     ]
// }


// const ProductDesc = () => {
//     return (
//         <section>

//             <div className='max-w-6xl mx-auto p-8 rounded-lg'>
//                 <div className='flex flex-col md:flex-row'>
//                     <div className='hidden md:flex flex-col space-y-4 mr-6'>
//                         {selectedProduct.images.map((images, index) => (
//                             <img src={images.src} alt={images.alt || `Thumbnail ${index}`}
//                                 className="w-20 h-20 object-cover rounded-lg cursor-pointer border" />
//                         ))}
//                     </div>

//                     <div className='md:w-1/2'>
//                         <div className="mb-4">
//                             <img src={selectedProduct.images[0]?.src} alt="Main Product"
//                                 className='w-full object-cover h-[80vh] rounded-lg' />
//                         </div>

//                         <div className='md:hidden flex overscroll-x-scroll space-x-3 mb-3'>
//                             {selectedProduct.images.map((images, index) => (
//                                 <img src={images.src} alt={images.alt || `Thumbnail ${index}`}
//                                     className="w-20 h-20 object-cover rounded-lg cursor-pointer border" />
//                             ))}
//                         </div>


//                         <div className='md:w-1/2 md:ml-10'>
//                             <h1 className='text-2xl md:text-3xl font-semibold mb-2'>
//                                 {selectedProduct.name}
//                             </h1>

//                             <p className='text-lg text-gray-400 mb-1 line-through'>
//                                 {selectedProduct.originalPrice && `${selectedProduct.originalPrice}`}
//                             </p>

//                             <p className='text-xl mb-2'>
//                                 ${selectedProduct.price}
//                             </p>

//                             <p className='text-(--hover) mb-3'>
//                                 {selectedProduct.desc}
//                             </p>

//                             <div className='mb-4'>
//                                 <p>Color:</p>
//                                 <div className='flex gap-2 mt-2'>
//                                     {selectedProduct.color.map((color) => (
//                                         <button key={color}
//                                             className='w-8 h-8 rounded-full border cursor-pointer'
//                                             style={{ backgroundColor: color.toLocaleLowerCase(), filter: "brightness(0.5)", }}
//                                         >
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>

//                             <div className="mb-4">
//                                 <p className='text-(--hover)'>Size:</p>
//                                 <div className='flex gap-2 mt-2'>
//                                     {selectedProduct.size.map((size) => (
//                                         <button key={size} className='px-4 py-2 cursor-pointer rounded border'>
//                                             {size}
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>
//                             <div className='mb-6'>
//                                 <p className='text-(--hover)'>Quantity:</p>
//                                 <div className='flex items-center space-x-4 mt-2'>
//                                     <button className='border-(--beige) border cursor-pointer h-9 w-9 rounded-[50%] text-[20px]'> - </button>
//                                     <span className='text-lg'>1</span>
//                                     <button className='border-(--beige) border cursor-pointer h-9 w-9 rounded-[50%] text-[20px]'> + </button>
//                                 </div>
//                             </div>

//                             <button className='btn2'>
//                                 ADD TO CART
//                             </button>

//                             {/* <div className="mt-10">
//                                 <h3 className='text-xl font-bold mb-4'>Characteristics:</h3>
//                                 <table className='w-full text-left text-sm text-gray-600'>
//                                     <tbody>
//                                         <tr>
//                                             <td className='py-1 text-(--beige)'>Brand</td>
//                                             <td className='py-1 '>{selectedProduct.brand}</td>
//                                         </tr>
//                                         <tr>
//                                             <td className='py-1 text-(--beige)'>Material</td>
//                                             <td className='py-1'>{selectedProduct.material}</td>
//                                         </tr>
//                                     </tbody>
//                                 </table>
//                             </div> */}
//                         </div>
//                     </div>
                
//                 </div>
        
//             </div>
//         </section>
//     )
// }

// export default ProductDesc


// import React, { useEffect, useState } from 'react'

// const selectedProduct = {
//     name: "Denim Skirt",
//     price: 70,
//     originalPrice: 100,
//     size: ["S", "M", "L", "XL"],
//     color: ["White", "Black"],
//     desc: "This is a stylish Jean skirt for any event",
//     images: [
//         {
//             src: "/src/img/elise-wilcox-4aQMAif1ZKk-unsplash.jpg",
//             alt: "Denim Skirt 1",
//         },
//         {
//             src: "/src/img/elise-wilcox-Gq8iMflhBxY-unsplash.jpg",
//             alt: "Denim Skirt 2",
//         },
//         {
//             src: "/src/img/elise-wilcox-XbsZoc7TLtk-unsplash.jpg",
//             alt: "Denim Skirt 3",
//         },
//         {
//             src: "/src/img/elise-wilcox-zNM61z9RZMA-unsplash.jpg",
//             alt: "Denim Skirt 4",
//         },
//     ]
// }

// const ProductDesc = () => {
//     const [mainImg, setMainImg] = useState("");

//     useEffect(() => {
//         if (selectedProduct?.images?.length > 0) {
//             // eslint-disable-next-line react-hooks/set-state-in-effect
//             setMainImg(selectedProduct.images[0].url);
//         }
//     }, [selectedProduct]);
//     return (
//         <section>
//             <div className='max-w-6xl mx-auto p-8 rounded-lg'>
//                 {/* Main Desktop Container: Side-by-Side Flex */}
//                 <div className='flex flex-col md:flex-row items-start gap-6'>

//                     {/* LEFT SIDE: Image Gallery Container */}
//                     <div className='w-full md:w-1/2 flex flex-col md:flex-row'>
//                         {/* Desktop Thumbnails */}
//                         <div className='hidden md:flex flex-col space-y-4 mr-6'>
//                             {selectedProduct.images.map((images, index) => (
//                                 <img
//                                     key={index}
//                                     src={images.src}
//                                     alt={images.alt || `Thumbnail ${index}`}
//                                     className="w-20 h-20 object-cover rounded-lg cursor-pointer border"
//                                     onClick={setMainImg(images.src)} 
//                                 />
//                             ))}
//                         </div>

//                         {/* Main Large Image */}
//                         <div className="mb-4 flex-1">
//                             <img
//                                 src={mainImg}
//                                 alt="Main Product"
//                                 className='w-full object-cover h-[50vh] md:h-[80vh] rounded-lg'
//                             />
//                         </div>

//                         {/* Mobile Horizontal Thumbnails */}
//                         <div className='md:hidden flex overflow-x-auto space-x-3 mb-3'>
//                             {selectedProduct.images.map((images, index) => (
//                                 <img
//                                     key={index}
//                                     src={images.src}
//                                     alt={images.alt || `Thumbnail ${index}`}
//                                     className="w-20 h-20 object-cover rounded-lg cursor-pointer border"
//                                 />
//                             ))}
//                         </div>
//                     </div>

//                     {/* RIGHT SIDE: Product Info Details Container */}
//                     <div className='w-full md:w-1/2 md:ml-10'>
//                         <h1 className='text-2xl md:text-3xl font-semibold mb-2 text-white'>
//                             {selectedProduct.name}
//                         </h1>

//                         <p className='text-lg text-gray-400 mb-1 line-through'>
//                             {selectedProduct.originalPrice && `$${selectedProduct.originalPrice}`}
//                         </p>

//                         <p className='text-xl mb-2 text-white'>
//                             ${selectedProduct.price}
//                         </p>

//                         <p className='text-gray-300 mb-3'>
//                             {selectedProduct.desc}
//                         </p>

//                         {/* Colors */}
//                         <div className='mb-4'>
//                             <p className='text-white'>Color:</p>
//                             <div className='flex gap-2 mt-2'>
//                                 {selectedProduct.color.map((color) => (
//                                     <button
//                                         key={color}
//                                         className='w-8 h-8 rounded-full border cursor-pointer'
//                                         style={{ backgroundColor: color.toLowerCase() }}
//                                     />
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Sizes */}
//                         <div className="mb-4">
//                             <p className='text-white'>Size:</p>
//                             <div className='flex gap-2 mt-2'>
//                                 {selectedProduct.size.map((size) => (
//                                     <button key={size} className='px-4 py-2 text-white cursor-pointer rounded border border-gray-600 hover:border-white'>
//                                         {size}
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Quantity */}
//                         <div className='mb-6'>
//                             <p className='text-white'>Quantity:</p>
//                             <div className='flex items-center space-x-4 mt-2 text-white'>
//                                 <button className='border border-gray-600 cursor-pointer h-9 w-9 rounded-full text-[20px] flex items-center justify-center'> - </button>
//                                 <span className='text-lg'>1</span>
//                                 <button className='border border-gray-600 cursor-pointer h-9 w-9 rounded-full text-[20px] flex items-center justify-center'> + </button>
//                             </div>
//                         </div>

//                         <button className='btn2 w-full md:w-auto px-6 py-3 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition-all'>
//                             ADD TO CART
//                         </button>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     )
// }

// export default ProductDesc;


import React, { useEffect, useState } from 'react'
import { toast } from "sonner";
const selectedProduct = {
    name: "Denim Skirt",
    price: 70,
    originalPrice: 100,
    size: ["S", "M", "L", "XL"],
    color: ["White", "Black"],
    desc: "This is a stylish Jean skirt for any event",
    images: [
        {
            src: "/src/img/elise-wilcox-4aQMAif1ZKk-unsplash.jpg",
            alt: "Denim Skirt 1",
        },
        {
            src: "/src/img/elise-wilcox-Gq8iMflhBxY-unsplash.jpg",
            alt: "Denim Skirt 2",
        },
        {
            src: "/src/img/elise-wilcox-XbsZoc7TLtk-unsplash.jpg",
            alt: "Denim Skirt 3",
        },
        {
            src: "/src/img/elise-wilcox-zNM61z9RZMA-unsplash.jpg",
            alt: "Denim Skirt 4",
        },
    ]
}

const ProductDesc = () => {
    const [mainImg, setMainImg] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectColor, setSelectColor] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);



    useEffect(() => {
        if (selectedProduct?.images?.length > 0) {
            // Fixed: Changed .url to .src to match your product data
            setMainImg(selectedProduct.images[0].src);
        }
    }, []); // Empty dependency array because selectedProduct is a static local constant

    const handleQuantityChange = (action) => {
        if (action === "plus") setQuantity((prev) => prev + 1);
        if (action === "minus" && quantity > 1) setQuantity((prev) => prev -1)
    }
    
    const handleAddToCart = () => {
        if (!selectedSize || !selectColor) {
            toast.error("Please select a size and color before adding to cart", {
                duration: 1000,
            });
            return
        }
        setIsButtonDisabled(true);

        setTimeout(() => {
            toast.success("Product added to cart!", {
                duration: 1000,
            });
            setIsButtonDisabled(false);
        }, 500)
    }

    return (
        <section className='px-4 py-14'>
            <h2 className="text-3xl text-center font-bold mb-4">
                Best Seller
            </h2>
            <div className='max-w-6xl mx-auto p-8 rounded-lg'>
                {/* Main Desktop Container: Side-by-Side Flex */}
                <div className='flex flex-col md:flex-row items-start gap-6'>

                    {/* LEFT SIDE: Image Gallery Container */}
                    <div className='w-full md:w-1/2 flex flex-col md:flex-row'>
                        {/* Desktop Thumbnails */}
                        <div className='hidden md:flex flex-col space-y-4 mr-6'>
                            {selectedProduct.images.map((images, index) => (
                                <img
                                    key={index}
                                    src={images.src}
                                    alt={images.alt || `Thumbnail ${index}`}
                                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${mainImg === images.src ? 'border-white' : 'border-gray-600'}`}
                                    // Fixed: Wrapped in an arrow function to prevent instant execution
                                    onClick={() => setMainImg(images.src)}
                                />
                            ))}
                        </div>

                        {/* Main Large Image */}
                        <div className="mb-4 flex-1">
                            <img
                                src={mainImg}
                                alt="Main Product"
                                className='w-full object-cover h-[50vh] md:h-[80vh] rounded-lg'
                            />
                        </div>

                        {/* Mobile Horizontal Thumbnails */}
                        <div className='md:hidden flex overflow-x-auto space-x-3 mb-3'>
                            {selectedProduct.images.map((images, index) => (
                                <img
                                    key={index}
                                    src={images.src}
                                    alt={images.alt || `Thumbnail ${index}`}
                                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${mainImg === images.src ? 'border-white' : 'border-gray-600'}`}
                                    // Fixed: Added onClick functionality to mobile view too
                                    onClick={() => setMainImg(images.src)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* RIGHT SIDE: Product Info Details Container */}
                    <div className='w-full md:w-1/2 md:ml-10'>
                        <h1 className='text-2xl md:text-3xl font-semibold mb-2 text-white'>
                            {selectedProduct.name}
                        </h1>

                        <p className='text-lg text-gray-400 mb-1 line-through'>
                            {selectedProduct.originalPrice && `$${selectedProduct.originalPrice}`}
                        </p>

                        <p className='text-xl mb-2 text-white'>
                            ${selectedProduct.price}
                        </p>

                        <p className='text-gray-300 mb-3'>
                            {selectedProduct.desc}
                        </p>

                        {/* Colors */}
                        <div className='mb-4'>
                            <p className='text-white'>Color:</p>
                            <div className='flex gap-2 mt-2'>
                                {selectedProduct.color.map((color) => (
                                    <button
                                        onClick={() => setSelectColor(color)}
                                        key={color}
                                        className={`w-8 h-8 rounded-full border cursor-pointer ${selectColor === color ? "border-4 border-(--beige)" : "border-gray-300" }`}
                                        style={{ backgroundColor: color.toLowerCase() }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Sizes */}
                        <div className="mb-4">
                            <p className='text-white'>Size:</p>
                            <div className='flex gap-2 mt-2'>
                                {selectedProduct.size.map((size) => (
                                    <button key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 cursor-pointer rounded border border-gray-600 hover:border-white 
                                        ${selectedSize === size ? "bg-(--beige) text-(--black)" : ""}`}>
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className='mb-6'>
                            <p className='text-white'>Quantity:</p>
                            <div className='flex items-center space-x-4 mt-2 text-white'>
                                <button
                                    onClick={() => handleQuantityChange("minus")}
                                    className='border border-gray-600 cursor-pointer h-9 w-9 rounded-full text-[20px] flex items-center justify-center'> - </button>
                                <span className='text-lg'>{quantity}</span>
                                <button
                                    onClick={() => handleQuantityChange("plus")}
                                    className='border border-gray-600 cursor-pointer h-9 w-9 rounded-full text-[20px] flex items-center justify-center'> + </button>
                            </div>
                        </div>

                        <button
                            disabled={isButtonDisabled}
                            onClick={handleAddToCart}
                            className={`btn2 w-full md:w-auto px-6 py-3 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition-all ${isButtonDisabled ? "cursor-not-allowed opacity-40" : "hover:bg-gray-900"}`}>
                            {isButtonDisabled ? "ADDING..." : "ADD TO CART"}
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ProductDesc;

