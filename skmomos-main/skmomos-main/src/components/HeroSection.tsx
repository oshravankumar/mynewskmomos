import { Button } from '@/components/ui/button';
import { Clock, MapPin, Phone } from 'lucide-react';
import heroImage from '@/assets/hero-momos.jpg';

interface HeroSectionProps {
  onOrderClick: () => void;
}

export function HeroSection({ onOrderClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              SK <span className="text-orange-glow">MOMOS</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              Serving the most delicious steamed and fried momos in town. 
              Fresh ingredients, authentic flavors, made with love.
            </p>
          </div>

          <div className="animate-scale-in flex flex-col sm:flex-row gap-4 mb-8">
            <Button 
              onClick={onOrderClick}
              size="lg"
              className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-4"
            >
              Order Now - Pickup Only
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="text-white border-white/30 hover:bg-white/10 text-lg px-8 py-4"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Menu
            </Button>
          </div>

          {/* Quick Info */}
          <div className="animate-bounce-in grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
            <div className="flex items-center space-x-3 bg-black/30 rounded-lg p-4">
              <Clock className="w-6 h-6 text-orange-glow" />
              <div>
                <p className="font-semibold">Ready in 10-15 mins</p>
                <p className="text-sm text-gray-300">Quick pickup</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-black/30 rounded-lg p-4">
              <MapPin className="w-6 h-6 text-orange-glow" />
              <div>
                <p className="font-semibold">Pickup Only</p>
                <p className="text-sm text-gray-300">No home delivery</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-black/30 rounded-lg p-4">
              <Phone className="w-6 h-6 text-orange-glow" />
              <div>
                <p className="font-semibold">Call to Order</p>
                <p className="text-sm text-gray-300">+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}