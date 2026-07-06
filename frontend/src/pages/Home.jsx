import Hero from "../components/Layout/Hero"
import Collection from "../components/Products/Collection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDesc from "../components/Products/ProductDesc";
import TopWears from "../components/Products/TopWears";




const Home = () => {
  return (
    <div>
      <Hero />
      <Collection />
      <NewArrivals />
      <ProductDesc />
      <TopWears />
    </div>
  )
}

export default Home;
