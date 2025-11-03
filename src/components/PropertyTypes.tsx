import { Link } from "react-router-dom";
import buyImage from "@/assets/buy-property.jpg";
import rentImage from "@/assets/rent-property.jpg";

const PropertyTypes = () => {
  const types = [
    {
      title: "Buy",
      image: buyImage,
      description: "Find your dream home",
      link: "/buy",
    },
    {
      title: "Rent",
      image: rentImage,
      description: "Discover the perfect rental",
      link: "/rent",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground uppercase tracking-wider animate-fade-in">
          What are you looking for?
        </h2>
        <div className="h-1 w-24 bg-accent mx-auto mb-12 animate-slide-in-left"></div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {types.map((type, index) => (
            <Link
              key={type.title}
              to={type.link}
              className={`group relative h-96 overflow-hidden rounded-lg cursor-pointer animate-fade-in stagger-${index + 1}`}
            >
              <img
                src={type.image}
                alt={type.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground transition-transform duration-300 group-hover:scale-105">
                <h3 className="text-5xl font-bold mb-2 uppercase tracking-wider">{type.title}</h3>
                <p className="text-lg opacity-90">{type.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyTypes;
