import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, XCircle, Users } from 'lucide-react';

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
}

interface OrderQueueProps {
  orders: Order[];
}

export function OrderQueue({ orders }: OrderQueueProps) {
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'accepted': return <Users className="w-4 h-4" />;
      case 'ready': return <CheckCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const activeOrders = orders.filter(order => 
    ['pending', 'accepted', 'ready'].includes(order.status)
  );

  const pendingCount = activeOrders.filter(order => order.status === 'pending').length;
  const acceptedCount = activeOrders.filter(order => order.status === 'accepted').length;
  const readyCount = activeOrders.filter(order => order.status === 'ready').length;

  if (activeOrders.length === 0) {
    return (
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Order Queue
            </h2>
            <p className="text-xl text-muted-foreground">
              No active orders at the moment. Place your order to see it here!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Live Order Queue
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Track your order status and see your position in the queue
          </p>

          {/* Queue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-yellow-600 mb-2">{pendingCount}</div>
                <div className="text-sm text-muted-foreground">Pending Orders</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">{acceptedCount}</div>
                <div className="text-sm text-muted-foreground">Being Prepared</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">{readyCount}</div>
                <div className="text-sm text-muted-foreground">Ready for Pickup</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeOrders.map((order, index) => {
            const pickupTime = new Date(order.pickupTime).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            });

            return (
              <Card 
                key={order.id} 
                className="hover:shadow-warm transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-foreground">
                        Order #{order.id.slice(-4)}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">{order.customerName}</p>
                    </div>
                    <Badge className={`${getStatusColor(order.status)} text-white`}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(order.status)}
                        <span className="capitalize">{order.status}</span>
                      </div>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-2">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between text-sm">
                        <span className="text-foreground">{item.name} ×{item.quantity}</span>
                        <span className="text-muted-foreground">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-border pt-2 flex justify-between font-semibold">
                      <span className="text-foreground">Total:</span>
                      <span className="text-primary">₹{order.total}</span>
                    </div>
                  </div>

                  {/* Pickup Time */}
                  <div className="flex items-center space-x-2 p-3 bg-secondary rounded-lg">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Pickup Time</div>
                      <div className="text-sm text-muted-foreground">{pickupTime}</div>
                    </div>
                  </div>

                  {/* Queue Position */}
                  {order.status === 'pending' && (
                    <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                        Position in Queue: #{index + 1}
                      </div>
                    </div>
                  )}

                  {order.status === 'ready' && (
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-sm font-medium text-green-800 dark:text-green-200">
                        🎉 Ready for Pickup!
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}