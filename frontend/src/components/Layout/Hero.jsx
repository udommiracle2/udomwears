import { Link } from "react-router-dom";
import bannerImg from "../../img/julian-tong-ligEXpwSzeQ-unsplash.jpg";

const Hero = () => {
  return (
    <div>
      <section className="relative">
        <img src={bannerImg} className="h-screen w-full object-cover" alt="Udom" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center p-6">
            <h1 className="text-5xl z-50 md:text-8xl mb-3 font-bold uppercase tracking-widest">Dress <span className="text-(--topbarBg) italic">With</span><br /> Style</h1>
            <p className="text-[16px] md:text-lg mb-6">Dive into our latest products.</p>
            <Link to="#" className="btn2">
              Show Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero;
