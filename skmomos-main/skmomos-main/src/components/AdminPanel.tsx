import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Phone, 
  Users, 
  DollarSign,
  Package,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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

interface AdminPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ orders, onUpdateOrderStatus, isOpen, onClose }: AdminPanelProps) {
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  const handleLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAuthenticated(true);
      toast({
        title: "Admin Access Granted",
        description: "Welcome to the admin panel"
      });
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid password",
        variant: "destructive"
      });
    }
  };

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    onUpdateOrderStatus(orderId, newStatus);
    
    const statusMessages = {
      accepted: "Order accepted and added to preparation queue",
      ready: "Order marked as ready for pickup",
      completed: "Order marked as completed",
      rejected: "Order has been rejected"
    };

    toast({
      title: "Order Status Updated",
      description: statusMessages[newStatus] || "Status updated successfully"
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'accepted': return 'bg-blue-500';
      case 'ready': return 'bg-green-500';
      case 'completed': return 'bg-gray-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Calculate statistics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const todayRevenue = orders
    .filter(o => o.status === 'completed' && 
      new Date(o.orderTime).toDateString() === new Date().toDateString())
    .reduce((sum, o) => sum + o.total, 0);

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground flex items-center space-x-2">
            <Settings className="w-6 h-6" />
            <span>SK MOMOS - Admin Panel</span>
          </DialogTitle>
        </DialogHeader>

        {!isAuthenticated ? (
          <div className="space-y-6 py-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Admin Authentication Required</h3>
              <div className="max-w-sm mx-auto space-y-4">
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                />
                <Button onClick={handleLogin} className="w-full bg-gradient-primary">
                  Login to Admin Panel
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Statistics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Package className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{totalOrders}</div>
                  <div className="text-sm text-muted-foreground">Total Orders</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{pendingOrders}</div>
                  <div className="text-sm text-muted-foreground">Pending Orders</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">₹{todayRevenue}</div>
                  <div className="text-sm text-muted-foreground">Today's Revenue</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {orders.filter(o => ['accepted', 'ready'].includes(o.status)).length}
                  </div>
                  <div className="text-sm text-muted-foreground">Active Orders</div>
                </CardContent>
              </Card>
            </div>

            {/* Orders Management */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Order Management</h3>
              
              {orders.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="text-muted-foreground">No orders yet</div>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {orders
                    .sort((a, b) => new Date(b.orderTime).getTime() - new Date(a.orderTime).getTime())
                    .map((order) => {
                      const orderTime = new Date(order.orderTime).toLocaleString('en-IN');
                      const pickupTime = new Date(order.pickupTime).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                      });

                      return (
                        <Card key={order.id} className="border-l-4" 
                              style={{ borderLeftColor: getStatusColor(order.status).replace('bg-', '') }}>
                          <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <CardTitle className="text-lg text-foreground">
                                  Order #{order.id.slice(-4)}
                                </CardTitle>
                                <div className="text-sm text-muted-foreground space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <Users className="w-4 h-4" />
                                    <span>{order.customerName}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Phone className="w-4 h-4" />
                                    <span>{order.customerPhone}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4" />
                                    <span>Ordered: {orderTime}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4" />
                                    <span>Pickup: {pickupTime}</span>
                                  </div>
                                </div>
                              </div>
                              <Badge className={`${getStatusColor(order.status)} text-white`}>
                                {order.status.toUpperCase()}
                              </Badge>
                            </div>
                          </CardHeader>

                          <CardContent className="space-y-4">
                            {/* Order Items */}
                            <div className="space-y-2">
                              <h4 className="font-medium text-foreground">Items:</h4>
                              {order.items.map((item, index) => (
                                <div key={index} className="flex justify-between text-sm border-b border-border/50 pb-1">
                                  <span className="text-foreground">{item.name} ×{item.quantity}</span>
                                  <span className="text-muted-foreground">₹{item.price * item.quantity}</span>
                                </div>
                              ))}
                              <div className="flex justify-between font-semibold pt-2">
                                <span className="text-foreground">Total:</span>
                                <span className="text-primary">₹{order.total}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Payment: {order.paymentMethod === 'cash' ? 'Cash at Store' : 'Online'}
                              </div>
                            </div>

                            {/* Special Instructions */}
                            {order.specialInstructions && (
                              <div className="p-3 bg-secondary rounded-lg">
                                <h4 className="font-medium text-foreground text-sm mb-1">Special Instructions:</h4>
                                <p className="text-sm text-muted-foreground">{order.specialInstructions}</p>
                              </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-2">
                              {order.status === 'pending' && (
                                <>
                                  <Button
                                    size="sm"
                                    onClick={() => handleStatusUpdate(order.id, 'accepted')}
                                    className="bg-blue-500 hover:bg-blue-600"
                                  >
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Accept Order
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => handleStatusUpdate(order.id, 'rejected')}
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Reject
                                  </Button>
                                </>
                              )}
                              
                              {order.status === 'accepted' && (
                                <Button
                                  size="sm"
                                  onClick={() => handleStatusUpdate(order.id, 'ready')}
                                  className="bg-green-500 hover:bg-green-600"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Mark Ready
                                </Button>
                              )}
                              
                              {order.status === 'ready' && (
                                <Button
                                  size="sm"
                                  onClick={() => handleStatusUpdate(order.id, 'completed')}
                                  className="bg-gray-500 hover:bg-gray-600"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Mark Completed
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}