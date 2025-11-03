import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertyTypes from "@/components/PropertyTypes";
import FeaturedProperties from "@/components/FeaturedProperties";
import BuyProperties from "@/components/BuyProperties";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PropertyTypes />
      <FeaturedProperties />
      <BuyProperties />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
