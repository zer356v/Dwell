import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import rentHero from "@/assets/rent-hero.jpg";
import property6 from "@/assets/property-6.jpg";
import property8 from "@/assets/property-8.jpg";
import property9 from "@/assets/property-9.jpg";

const Rent = () => {
  const properties = [
    {
      id: 1,
      image: property6,
      title: "Modern Loft Downtown",
      location: "San Francisco, CA",
      price: "$3,200/mo",
      beds: 2,
      baths: 2,
      sqft: "1,400",
      type: "RENT",
    },
    {
      id: 2,
      image: property8,
      title: "Cozy Studio Apartment",
      location: "Portland, OR",
      price: "$1,800/mo",
      beds: 1,
      baths: 1,
      sqft: "650",
      type: "RENT",
    },
    {
      id: 3,
      image: property9,
      title: "Spacious Two Bedroom",
      location: "Seattle, WA",
      price: "$2,500/mo",
      beds: 2,
      baths: 2,
      sqft: "1,200",
      type: "RENT",
    },
    {
      id: 4,
      image: property6,
      title: "Luxury Apartment",
      location: "Chicago, IL",
      price: "$4,200/mo",
      beds: 3,
      baths: 2,
      sqft: "1,800",
      type: "RENT",
    },
    {
      id: 5,
      image: property8,
      title: "Charming Studio",
      location: "Denver, CO",
      price: "$1,600/mo",
      beds: 1,
      baths: 1,
      sqft: "550",
      type: "RENT",
    },
    {
      id: 6,
      image: property9,
      title: "Family-Friendly Home",
      location: "Phoenix, AZ",
      price: "$3,000/mo",
      beds: 3,
      baths: 2,
      sqft: "2,100",
      type: "RENT",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${rentHero})` }}
        >
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <p className="text-accent font-semibold uppercase tracking-widest mb-2">
            Our Exclusive Properties
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground">
            Rent
          </h1>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Card
                key={property.id}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    {property.type}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-card-foreground">{property.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      <span>{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      <span>{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      <span>{property.sqft} sqft</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-accent">{property.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rent;
