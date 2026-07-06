import { Link } from "react-router-dom"
import menImg from "../../img/Dommdl4.jpg"
import womenImg from "../../img/aiony-haust-K0DxxljcRv0-unsplash.jpg"
import kidsImg from "../../img/download (2).jpg"

const Collection = () => {
    return (
        <section className="grid py-15 px-5 lg:px-0">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 px-3 gap-14 lg:px-0">
                    <Link to="/collections/all?gender=women">
                        <div className="container mx-auto flex-col md:flex-row gap-8">
                        <div className="relative flex-1">
                            <img src={menImg} className="h-[400px] w-full rounded-[7px] object-cover" alt="" />
                            <div className="absolute inset-0 bg-black/25 rounded-[7px] h-[400px] w-full">
                                <h2 className="text-xl text-center text-(--topbarBg) pt-45 font-semibold mb-3">
                                        Men's Collection
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link to="/collections/all?gender=women">
                        <div className="container mx-auto flex-col md:flex-row gap-8">
                            <div className="relative flex-1">
                            <img src={womenImg} className="h-[400px] rounded-[7px] w-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-black/25 h-[400px] rounded-[7px] w-full">
                                <h2 className="text-xl text-center text-(--topbarBg) pt-45 font-semibold mb-3">
                                        Women's Collection
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link to="/collections/all?gender=women">
                        <div className="container mx-auto flex-col md:flex-row gap-8">
                            <div className="relative flex-1">
                            <img src={kidsImg} className="h-[400px] rounded-[7px] w-full object-cover" alt="" />
                            <div className="absolute inset-0 rounded-[7px] bg-black/25 h-[400px] w-full">
                                    <h2 className="text-xl text-center text-(--topbarBg) pt-45 font-semibold mb-3">
                                        Kid's Collection
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </Link>
            </div>
        </section>
    )
}

export default Collection;
