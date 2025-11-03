import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import buyHero from "@/assets/buy-hero.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property7 from "@/assets/property-7.jpg";

const Buy = () => {
  const properties = [
    {
      id: 1,
      image: property1,
      title: "Luxury Villa with Pool",
      location: "Beverly Hills, CA",
      price: "$2,450,000",
      beds: 5,
      baths: 4,
      sqft: "4,200",
      type: "BUY",
    },
    {
      id: 2,
      image: property2,
      title: "Downtown Penthouse",
      location: "Manhattan, NY",
      price: "$3,200,000",
      beds: 3,
      baths: 3,
      sqft: "2,800",
      type: "BUY",
    },
    {
      id: 3,
      image: property3,
      title: "Suburban Family Home",
      location: "Austin, TX",
      price: "$875,000",
      beds: 4,
      baths: 3,
      sqft: "3,100",
      type: "BUY",
    },
    {
      id: 4,
      image: property4,
      title: "Beachfront Paradise",
      location: "Miami Beach, FL",
      price: "$4,750,000",
      beds: 6,
      baths: 5,
      sqft: "5,500",
      type: "BUY",
    },
    {
      id: 5,
      image: property5,
      title: "Historic Townhouse",
      location: "Boston, MA",
      price: "$1,890,000",
      beds: 4,
      baths: 3,
      sqft: "3,400",
      type: "BUY",
    },
    {
      id: 6,
      image: property7,
      title: "Mountain Retreat",
      location: "Aspen, CO",
      price: "$2,950,000",
      beds: 5,
      baths: 4,
      sqft: "4,100",
      type: "BUY",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${buyHero})` }}
        >
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <p className="text-accent font-semibold uppercase tracking-widest mb-2">
            Our Exclusive Properties
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground">
            Buy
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

export default Buy;
