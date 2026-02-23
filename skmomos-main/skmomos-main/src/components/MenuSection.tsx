import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus } from 'lucide-react';
import steamMomosImage from '@/assets/steam-momos.jpg';
import friedMomosImage from '@/assets/fried-momos.jpg';
import eggRollsImage from '@/assets/egg-rolls.jpg';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
}

interface MenuSectionProps {
  cart: { [key: string]: number };
  onAddToCart: (itemId: string) => void;
  onRemoveFromCart: (itemId: string) => void;
}

export function MenuSection({ cart, onAddToCart, onRemoveFromCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const menuItems: MenuItem[] = [
    {
      id: 'steam-veg',
      name: 'Steamed Veg Momos',
      description: 'Fresh vegetables wrapped in soft dough, steamed to perfection',
      price: 80,
      image: steamMomosImage,
      category: 'steamed',
      isVeg: true
    },
    {
      id: 'steam-chicken',
      name: 'Steamed Chicken Momos',
      description: 'Juicy chicken filling with aromatic spices, steamed fresh',
      price: 120,
      image: steamMomosImage,
      category: 'steamed',
      isVeg: false
    },
    {
      id: 'fried-veg',
      name: 'Fried Veg Momos',
      description: 'Crispy golden momos with vegetable filling',
      price: 100,
      image: friedMomosImage,
      category: 'fried',
      isVeg: true
    },
    {
      id: 'fried-chicken',
      name: 'Fried Chicken Momos',
      description: 'Crunchy exterior with tender chicken filling inside',
      price: 140,
      image: friedMomosImage,
      category: 'fried',
      isVeg: false
    },
    {
      id: 'egg-roll-veg',
      name: 'Veg Egg Roll',
      description: 'Crispy roll filled with fresh vegetables and egg',
      price: 60,
      image: eggRollsImage,
      category: 'rolls',
      isVeg: true
    },
    {
      id: 'egg-roll-chicken',
      name: 'Chicken Egg Roll',
      description: 'Delicious roll with chicken and egg filling',
      price: 90,
      image: eggRollsImage,
      category: 'rolls',
      isVeg: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'steamed', name: 'Steamed Momos' },
    { id: 'fried', name: 'Fried Momos' },
    { id: 'rolls', name: 'Egg Rolls' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Delicious Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose from our variety of freshly made momos and egg rolls. 
            All items are prepared fresh daily with quality ingredients.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "bg-gradient-primary" : ""}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card 
              key={item.id} 
              className="overflow-hidden hover:shadow-warm transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <Badge 
                  className={`absolute top-4 right-4 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}
                >
                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                </Badge>
              </div>

              <CardHeader>
                <CardTitle className="flex justify-between items-start">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-primary font-bold">₹{item.price}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  {cart[item.id] > 0 ? (
                    <div className="flex items-center space-x-3">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="font-semibold text-lg min-w-[2rem] text-center">
                        {cart[item.id]}
                      </span>
                      <Button 
                        size="sm"
                        className="bg-gradient-primary"
                        onClick={() => onAddToCart(item.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      onClick={() => onAddToCart(item.id)}
                      className="bg-gradient-primary hover:shadow-warm"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}