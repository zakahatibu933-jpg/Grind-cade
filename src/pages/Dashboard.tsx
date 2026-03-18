import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth } from '../firebase';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { Order } from '../types';
import { Clock, CheckCircle, Trash2, LogOut, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard: React.FC = () => {
  const [passphrase, setPassphrase] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Hardcoded passphrase for simplicity as requested
  const DASHBOARD_PASSPHRASE = 'grind322';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passphrase === DASHBOARD_PASSPHRASE) {
      setIsAuthenticated(true);
      toast.success('Welcome back, Zaka');
    } else {
      toast.error('Incorrect passphrase');
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const q = query(collection(db, 'orders'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      setOrders(ordersData);
      setIsLoading(false);
    }, (error) => {
      console.error('Firestore error:', error);
      toast.error('Failed to load orders');
    });

    return () => unsubscribe();
  }, [isAuthenticated]);

  const updateOrderStatus = async (orderId: string, newStatus: 'pending' | 'confirmed' | 'ready') => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
      toast.success(`Order marked as ${newStatus}`);
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update status');
    }
  };

  const deleteOrder = async (orderId: string) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await deleteDoc(doc(db, 'orders', orderId));
      toast.success('Order deleted');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete order');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full text-center">
          <div className="font-serif text-4xl mb-8">The Grind Dashboard</div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Passphrase" 
              value={passphrase} 
              onChange={e => setPassphrase(e.target.value)} 
              className="w-full bg-cream border border-espresso/10 px-4 py-3 font-sans focus:outline-none focus:border-sage transition-colors text-center"
            />
            <button type="submit" className="btn-primary w-full py-4">Access Dashboard</button>
          </form>
        </motion.div>
      </div>
    );
  }

  const todayOrders = orders.filter(o => {
    const date = o.timestamp?.toDate();
    if (!date) return false;
    const today = new Date();
    return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
  });

  const totalRevenue = todayOrders.reduce((acc, o) => acc + o.total, 0);

  return (
    <div className="pt-32 pb-32 px-6 md:px-12 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h1 className="text-[52px] md:text-[64px] mb-4">Dashboard</h1>
            <div className="flex gap-8">
              <div>
                <div className="label-caps opacity-50 mb-1">Today's Orders</div>
                <div className="font-serif text-3xl">{todayOrders.length}</div>
              </div>
              <div>
                <div className="label-caps opacity-50 mb-1">Today's Revenue</div>
                <div className="font-serif text-3xl">R{totalRevenue}</div>
              </div>
            </div>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="btn-outline flex items-center gap-2">
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {isLoading ? (
            <div className="text-center py-20 opacity-40 italic">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20 opacity-40 italic">No orders yet.</div>
          ) : (
            orders.map((order) => (
              <motion.div 
                key={order.id} 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-8 border border-espresso/5 bg-white shadow-sm flex flex-col md:flex-row gap-8 items-start md:items-center ${order.status === 'ready' ? 'opacity-50' : ''}`}
              >
                <div className="flex-grow">
                  <div className="flex justify-between items-baseline mb-4">
                    <h3 className="text-2xl font-serif">{order.name}</h3>
                    <span className="font-mono text-sm opacity-50">{order.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span>{item.quantity}x {item.name}</span>
                        <span className="opacity-50">{item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-baseline pt-4 border-t border-espresso/5">
                    <span className="label-caps opacity-50">Total</span>
                    <span className="font-serif text-2xl text-sage">R{order.total}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full md:w-48">
                  <div className="label-caps opacity-50 mb-1">Status: {order.status}</div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateOrderStatus(order.id!, 'confirmed')}
                      className={`flex-grow py-2 text-[10px] label-caps border ${order.status === 'confirmed' ? 'bg-sage text-cream border-sage' : 'border-espresso/10 hover:border-sage'}`}
                    >
                      Confirm
                    </button>
                    <button 
                      onClick={() => updateOrderStatus(order.id!, 'ready')}
                      className={`flex-grow py-2 text-[10px] label-caps border ${order.status === 'ready' ? 'bg-espresso text-cream border-espresso' : 'border-espresso/10 hover:border-espresso'}`}
                    >
                      Ready
                    </button>
                  </div>
                  <button 
                    onClick={() => deleteOrder(order.id!)}
                    className="w-full py-2 text-[10px] label-caps border border-red-100 text-red-400 hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
