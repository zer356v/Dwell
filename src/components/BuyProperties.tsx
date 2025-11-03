import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property7 from "@/assets/property-7.jpg";

const BuyProperties = () => {
  const properties = [
    {
      id: 1,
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
      id: 2,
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
      id: 3,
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
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 animate-fade-in">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">Exclusive Listings</p>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Properties to Buy</h2>
            <Link to="/buy">
              <Button variant="outline" className="hidden md:inline-flex">
                View All
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <Card
              key={property.id}
              className={`overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer animate-fade-in stagger-${index + 1}`}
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

        <div className="text-center mt-8 md:hidden">
          <Link to="/buy">
            <Button variant="outline">View All Buy Properties</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BuyProperties;
