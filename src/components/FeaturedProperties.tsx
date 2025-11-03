import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const FeaturedProperties = () => {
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
  ];

  return (
    <section id="properties" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="mb-12 animate-fade-in">
          <p className="text-accent font-semibold uppercase tracking-wider mb-2">New Properties</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">For Sale</h2>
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
      </div>
    </section>
  );
};

export default FeaturedProperties;
