import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { MenuSection } from '@/components/MenuSection';
import { OrderModal } from '@/components/OrderModal';
import { OrderQueue } from '@/components/OrderQueue';
import { AdminPanel } from '@/components/AdminPanel';
import { Footer } from '@/components/Footer';

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
  status: 'pending' | 'accepted' | 'ready' | 'completed' | 'rejected';
  pickupTime: string;
  orderTime: string;
  paymentMethod: string;
  specialInstructions?: string;
}

const Index = () => {
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from localStorage on component mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('sk-momos-orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem('sk-momos-orders', JSON.stringify(orders));
  }, [orders]);

  const handleAddToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
    }));
  };

  const handleOrderSubmit = (orderData: Order) => {
    setOrders(prev => [orderData, ...prev]);
    setCart({}); // Clear cart after order
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        cartCount={cartCount}
        onOrderClick={() => setIsOrderModalOpen(true)}
      />
      
      <HeroSection onOrderClick={() => setIsOrderModalOpen(true)} />
      
      <FeaturesSection />
      
      <MenuSection 
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
      />
      
      <OrderQueue orders={orders} />
      
      <Footer />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cart={cart}
        onOrderSubmit={handleOrderSubmit}
      />

      <AdminPanel
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
      />

      {/* Admin Access Button */}
      <Button
        onClick={() => setIsAdminPanelOpen(true)}
        className="fixed bottom-6 right-6 bg-warm-brown hover:bg-warm-brown/90 text-white shadow-lg z-40"
        size="lg"
      >
        <Settings className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default Index;
