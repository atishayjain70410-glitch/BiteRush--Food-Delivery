import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import TrendingRestaurants from "../components/TrendingRestaurants";
import PickForMe from "../components/PickForMe";
import Offers from "../components/Offers";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <TrendingRestaurants />
        <PickForMe />
        <Offers />
      </main>
      <Footer />
    </>
  );
}

export default Home;