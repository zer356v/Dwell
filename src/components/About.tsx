import { Building2, Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Building2, value: "500+", label: "Properties Sold" },
    { icon: Award, value: "25+", label: "Years Experience" },
    { icon: Users, value: "1000+", label: "Happy Clients" },
    { icon: TrendingUp, value: "$2B+", label: "Total Sales" },
  ];

  return (
    <section id="team" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Dwell Properties</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            For over 25 years, Dwell Properties has been the trusted name in luxury real estate. Our team of
            experienced professionals is dedicated to helping you find the perfect property, whether you're
            buying your dream home or making a smart investment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`flex flex-col items-center p-6 bg-secondary rounded-lg hover:shadow-lg transition-all duration-300 hover-scale animate-fade-in stagger-${index + 1}`}
              >
                <Icon className="h-12 w-12 text-accent mb-4" />
                <p className="text-3xl font-bold text-foreground mb-2">{stat.value}</p>
                <p className="text-muted-foreground text-center">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
