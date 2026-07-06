import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const NewArrivals = () => {

    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(false);
    const [camScrollLeft, setCamScrollLeft] = useState(false);
    const [camScrollRight, setCamScrollRight] = useState(true);

    const newArrivals = [
        {
            id: "1",
            name: "Watches",
            price: 45,
            images: [
                {
                    src: "/src/img/vinoth-ragunathan-YYSQizkOkvM-unsplash.jpg",
                    alt: "Watches",
                }
            ]
        },
        {
            id: "2",
            name: "Winter Jacket",
            price: 30,
            images: [
                {
                    src: "/src/img/good-faces-apmPxos4xLc-unsplash.jpg",
                    alt: "Winter Jacket",
                }
            ]
        },
        {
            id: "3",
            name: "Suits",
            price: 60,
            images: [
                {
                    src: "/src/img/reza-delkhosh-NTrI8tjgKo8-unsplash.jpg",
                    alt: "Suits",
                }
            ]
        },
        {
            id: "4",
            name: "Sweatshirt",
            price: 20,
            images: [
                {
                    src: "/src/img/good-faces-VjE0Lt9Ix_8-unsplash.jpg",
                    alt: "Sweatshirts",
                }
            ]
        },
        {
            id: "5",
            name: "Winter Jacket",
            price: 25,
            images: [
                {
                    src: "/src/img/julian-tong-IC1cyZW1XRA-unsplash.jpg",
                    alt: "Winter Jacket",
                }
            ]
        }
    ]

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    }

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = x - startX;
        scrollRef.current.scrollLeft = scrollLeft - walk;
    }

    const handleMouseUpOrLeave = () => {
        setIsDragging(false);
    }

    const scroll = (direction) => {
        const scrollAmount = direction === "left" ? -300 : 300;
        scrollRef.current.scrollBy({ left: scrollAmount, behaviour: "smooth" });

    };

    const updateScrollButtons = () => {
        const container = scrollRef.current;

        if (container) {
            const leftScroll = container.scrollLeft;
            const rightScrollable = container.scrollWidth > leftScroll + container.clientWidth;

            setCamScrollLeft(leftScroll > 0);
        }
        console.log({
            scrollLeft: container.scrollLeft,
            clientWidth: container.clientWidth,
            containerScrollWidth: container.scrollWidth,
            offsetLeft: scrollRef.current.offsetLeft,
        });
    }

    useEffect(() => {
        const container = scrollRef.current;
        if (container) {
            container.addEventListener("scroll", updateScrollButtons);
            updateScrollButtons();
            return () => container.removeEventListener("scroll", updateScrollButtons)
        }
    }, []);

    return (
        <section className='bg-(--beige) text-(--black) px-6 py-16 pt-6 pb-10'>
            <div className='relative container mb-10 mx-auto text-center'>
                <h2 className='text-3xl text-(--black) font-semibold mb-3'>New Arrivals</h2>
                <p>
                    Explore our latest styles, update your wardrobe to the latest fashion
                </p>

                <div className='absolute right-0 bottom-[-65px] flex space-x-1.5'>
                    <button onClick={() => scroll("left")}
                        disabled={!camScrollLeft}
                        className={`p-2 cursor-pointer rounded-[50%] border
                        ${camScrollLeft ? "bg-(--beige) text-(--black)" : "bg-(--hover) text-(--beige) cursor-not-allowed"}`}>
                        <FiChevronLeft className='h-6 w-6'/>
                    </button>
                    <button onClick={() => scroll("right")}
                        className={`p-2 cursor-pointer rounded-[50%] border
                        ${camScrollRight ? "bg-(--beige) text-(--black)" : "bg-(--hover) text-(--beige) cursor-not-allowed"}`}>
                        <FiChevronRight className='h-6 w-6'/>
                    </button>
                </div>
            </div>

            

            <div ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
              //  onMouseLeave={handMouseUpOrLeave}

                className={`container mx-auto overflow-x-hidden mt-24 flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}>
                {newArrivals.map((product) => (
                    <div key={product.id}
                        className='min-w-[75%] sm:min-w-[50%] lg:min-w-[30%] relative'>
                        <img src={product.images[0]?.src} alt={product.images[0]?.alt || product.name}
                            className='w-full h-[500px] object-cover rounded-lg'
                            draggable="false"
                        />
                        
                        <div className='absolute bottom-0 left-0 right-0 bg-opacity/50 backdrop-blur-md text-(--beige)
                            p-4 rounded-b-lg'>
                            <Link to={`/product/${product.id}`} className='block'>
                                <h4 className='font-medium'>{product.name}</h4>
                                <p className='mt-1'>${product.price}</p>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default NewArrivals
