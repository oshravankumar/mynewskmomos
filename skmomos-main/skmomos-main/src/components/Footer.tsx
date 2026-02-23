import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-warm-brown text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">SK</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">SK MOMOS</h3>
                <p className="text-sm text-gray-300">Pickup Only</p>
              </div>
            </div>
            <p className="text-gray-300">
              Serving the most delicious steamed and fried momos with fresh ingredients 
              and authentic flavors that keep you coming back for more.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-glow">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-glow" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-glow mt-1" />
                <div className="text-gray-300">
                  <p>Shop No. 123, Main Street</p>
                  <p>Local Market, City - 110001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-glow">Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-orange-glow" />
                <span className="text-gray-300">Operating Hours</span>
              </div>
              <div className="text-gray-300 space-y-1">
                <p>Monday - Sunday</p>
                <p>11:00 AM - 9:00 PM</p>
                <p className="text-sm text-yellow-300">Pickup orders only</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-glow">Follow Us</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-pink-600 p-3 rounded-full hover:bg-pink-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="text-gray-300">
              <p className="text-sm">Tag us in your posts!</p>
              <p className="text-sm font-medium text-orange-glow">#SKMomos #FreshMomos</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 SK MOMOS. All rights reserved. | Made with ❤️ for momo lovers
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Pickup only - No home delivery available
          </p>
        </div>
      </div>
    </footer>
  );
}