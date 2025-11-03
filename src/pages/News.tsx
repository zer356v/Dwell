import { Card, CardContent } from "@/components/ui/card";
import { Calendar, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property4 from "@/assets/property-4.jpg";

const News = () => {
  const newsArticles = [
    {
      id: 1,
      image: property1,
      title: "Luxury Real Estate Market Trends 2024",
      excerpt: "Discover the latest trends shaping the luxury real estate market this year, from sustainable building practices to smart home technology.",
      date: "March 15, 2024",
      author: "Sarah Johnson",
    },
    {
      id: 2,
      image: property2,
      title: "Top 10 Neighborhoods for Investment",
      excerpt: "Our expert analysis reveals the most promising neighborhoods for real estate investment opportunities in major cities across the country.",
      date: "March 10, 2024",
      author: "Michael Chen",
    },
    {
      id: 3,
      image: property4,
      title: "The Rise of Coastal Properties",
      excerpt: "Beachfront properties continue to see strong demand. Learn why coastal real estate remains a top choice for homebuyers and investors.",
      date: "March 5, 2024",
      author: "Emily Rodriguez",
    },
    {
      id: 4,
      image: property1,
      title: "First-Time Homebuyer's Guide",
      excerpt: "Essential tips and strategies for first-time homebuyers navigating today's competitive real estate market.",
      date: "February 28, 2024",
      author: "David Thompson",
    },
    {
      id: 5,
      image: property2,
      title: "Smart Home Technology Integration",
      excerpt: "How modern smart home features are transforming property values and buyer expectations in the luxury market.",
      date: "February 20, 2024",
      author: "Lisa Anderson",
    },
    {
      id: 6,
      image: property4,
      title: "Real Estate Investment Strategies",
      excerpt: "Expert insights on building a successful real estate investment portfolio in the current market climate.",
      date: "February 15, 2024",
      author: "Robert Martinez",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Header */}
      <section className="bg-primary py-24 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
            Latest News
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Stay updated with the latest trends and insights in real estate
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article) => (
              <Card
                key={article.id}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-card-foreground hover:text-accent transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                  </div>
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

export default News;
