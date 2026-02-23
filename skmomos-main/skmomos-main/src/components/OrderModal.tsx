import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Phone, CreditCard, Banknote } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: { [key: string]: number };
  onOrderSubmit: (orderData: any) => void;
}

export function OrderModal({ isOpen, onClose, cart, onOrderSubmit }: OrderModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const menuItems = {
    'steam-veg': { name: 'Steamed Veg Momos', price: 80 },
    'steam-chicken': { name: 'Steamed Chicken Momos', price: 120 },
    'fried-veg': { name: 'Fried Veg Momos', price: 100 },
    'fried-chicken': { name: 'Fried Chicken Momos', price: 140 },
    'egg-roll-veg': { name: 'Veg Egg Roll', price: 60 },
    'egg-roll-chicken': { name: 'Chicken Egg Roll', price: 90 }
  };

  const cartItems = Object.entries(cart).filter(([_, quantity]) => quantity > 0);
  const total = cartItems.reduce((sum, [itemId, quantity]) => {
    return sum + (menuItems[itemId as keyof typeof menuItems]?.price || 0) * quantity;
  }, 0);

  // Calculate pickup time (current time + 10 minutes)
  const pickupTime = new Date(Date.now() + 10 * 60 * 1000);
  const pickupTimeString = pickupTime.toLocaleTimeString('en-IN', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerName.trim() || !customerPhone.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name and phone number.",
        variant: "destructive"
      });
      return;
    }

    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add some items to your cart before ordering.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    const orderData = {
      id: Date.now().toString(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      items: cartItems.map(([itemId, quantity]) => ({
        id: itemId,
        name: menuItems[itemId as keyof typeof menuItems]?.name,
        price: menuItems[itemId as keyof typeof menuItems]?.price,
        quantity
      })),
      total,
      paymentMethod,
      specialInstructions: specialInstructions.trim(),
      pickupTime: pickupTime.toISOString(),
      status: 'pending',
      orderTime: new Date().toISOString()
    };

    try {
      onOrderSubmit(orderData);
      
      toast({
        title: "Order Placed Successfully!",
        description: `Your order will be ready for pickup at ${pickupTimeString}`,
      });

      // Reset form
      setCustomerName('');
      setCustomerPhone('');
      setPaymentMethod('cash');
      setSpecialInstructions('');
      
      onClose();
    } catch (error) {
      toast({
        title: "Order Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Complete Your Order
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Order Summary */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-lg mb-4 text-foreground">Order Summary</h3>
              {cartItems.map(([itemId, quantity]) => {
                const item = menuItems[itemId as keyof typeof menuItems];
                return (
                  <div key={itemId} className="flex justify-between items-center py-2 border-b border-border/50 last:border-b-0">
                    <div>
                      <span className="font-medium text-foreground">{item?.name}</span>
                      <span className="text-muted-foreground ml-2">×{quantity}</span>
                    </div>
                    <span className="font-semibold text-foreground">₹{(item?.price || 0) * quantity}</span>
                  </div>
                );
              })}
              <div className="flex justify-between items-center pt-4 border-t border-border font-bold text-lg">
                <span className="text-foreground">Total:</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </CardContent>
          </Card>

          {/* Pickup Time */}
          <Card className="bg-gradient-warm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Clock className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">Pickup Time</h4>
                  <p className="text-muted-foreground">
                    Ready for pickup at <Badge variant="secondary">{pickupTimeString}</Badge>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Full Name *</Label>
              <Input
                id="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <Label className="text-foreground">Payment Method</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex items-center space-x-2 cursor-pointer">
                  <Banknote className="w-4 h-4" />
                  <span>Cash at Store</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="online" id="online" />
                <Label htmlFor="online" className="flex items-center space-x-2 cursor-pointer">
                  <CreditCard className="w-4 h-4" />
                  <span>Pay Online</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Special Instructions */}
          <div className="space-y-2">
            <Label htmlFor="instructions" className="text-foreground">Special Instructions (Optional)</Label>
            <Textarea
              id="instructions"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Any special requests or dietary requirements..."
              rows={3}
            />
          </div>

          {/* Contact Info */}
          <Card className="bg-secondary">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">Need Help?</h4>
                  <p className="text-muted-foreground">Call us at +91 98765 43210</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1 bg-gradient-primary hover:shadow-warm"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Placing Order...' : `Place Order - ₹${total}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}