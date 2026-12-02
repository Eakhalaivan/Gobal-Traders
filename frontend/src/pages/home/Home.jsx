import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import HeroSection from "../../components/home/HeroSection";
import ServicesSection from "../../components/home/ServicesSection";
import ProductsShowcase from "../../components/home/ProductsShowcase";
import KVFreightServices from "../../components/services/KVFreightServices";
import GlobalNetworkSection from "../../components/home/GlobalNetworkSection";
import CargoShipAnimation from "../../components/logistics/CargoShipAnimation";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import About from "../about/About";
import Import from "../import/Import";
import Export from "../export/Export";
import Contact from "../contact/Contact";

function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-[#F7F8FA] text-[#172033]">
        <HeroSection />
        <About embedded />
        <Import embedded />
        <Export embedded />
        <ProductsShowcase />
        <KVFreightServices />
        <GlobalNetworkSection />
        <CargoShipAnimation />
        <WhyChooseUsSection />
        <ServicesSection />
        <Contact embedded />
      </main>
      <Footer />
    </>
  );
}

export default Home;
