import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import property7 from "@/assets/property-7.jpg";
import property8 from "@/assets/property-8.jpg";
import property9 from "@/assets/property-9.jpg";

const Properties = () => {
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
      id: 5,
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
      id: 6,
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
      id: 7,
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
      id: 8,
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
      id: 9,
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
      
      {/* Header */}
      <section className="bg-primary py-24 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest mb-2">
            Our Exclusive Properties
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
            All Properties
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Browse our complete collection of properties for sale and rent
          </p>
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

export default Properties;
