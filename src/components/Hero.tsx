import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-house.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-4 animate-slide-in-left">
          New Properties
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 uppercase tracking-widest animate-fade-in">
          Exclusively by Dwell
        </p>
        <Link to="/properties">
          <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto animate-slide-in-right hover-scale">
            Explore
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
