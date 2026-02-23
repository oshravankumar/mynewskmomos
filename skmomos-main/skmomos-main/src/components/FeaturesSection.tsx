import { Leaf, DollarSign, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function FeaturesSection() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      title: "Fresh Ingredients",
      description: "Made daily with the freshest vegetables and premium quality meat"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-primary" />,
      title: "Affordable Prices",
      description: "Delicious momos at pocket-friendly prices for everyone"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Quick Service",
      description: "Ready in just 10-15 minutes for immediate pickup"
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Pickup Only",
      description: "Fresh and hot momos available for takeaway service only"
    }
  ];

  return (
    <section className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Choose SK Momos?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're committed to serving you the best momos with quality ingredients 
            and authentic flavors that keep you coming back for more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover:shadow-warm transition-all duration-300 hover:-translate-y-2 animate-fade-in border-border/50"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}