import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WHATSAPP_NUMBER } from '../constants';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFirestoreError = (error: any, operationType: OperationType, path: string | null) => {
    const errInfo = {
      error: error instanceof Error ? error.message : String(error),
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || cart.length === 0) return;
    setIsSubmitting(true);

    try {
      // 1. Save to Firestore
      const orderData = {
        name,
        phone,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          note: item.note || ''
        })),
        total,
        status: 'pending',
        timestamp: serverTimestamp()
      };

      try {
        await addDoc(collection(db, 'orders'), orderData);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'orders');
      }

      // 2. Format WhatsApp Message
      const itemsText = cart.map(item => `• ${item.name} x${item.quantity} — R${item.price * item.quantity}${item.note ? `\n  Note: ${item.note}` : ''}`).join('\n');
      const message = `Hi, I'd like to place an order:\n\n${itemsText}\n\nTotal: R${total}\nName: ${name}\nPhone: ${phone}`;
      
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      
      // 3. Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
      // 4. Cleanup
      setIsSubmitting(false);
      clearCart();
      onClose();
      alert("Your order has been sent. The Grind will confirm via WhatsApp shortly.");
    } catch (error) {
      console.error("Order submission error:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-espresso/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-sage" />
                <h2 className="font-serif text-2xl">Your Order</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-espresso/5 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={48} strokeWidth={1} className="mb-4" />
                  <p className="font-serif italic">Your order is empty</p>
                  <button onClick={onClose} className="mt-4 label-caps hover:text-sage transition-colors">Start Browsing</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-serif text-lg">{item.name}</h3>
                        <span className="font-mono text-sm text-sage">R{item.price * item.quantity}</span>
                      </div>
                      {item.note && <p className="text-xs italic opacity-60 mb-2">Note: {item.note}</p>}
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center border border-espresso/10">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-espresso/5"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 font-mono text-xs">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-espresso/5"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="label-caps text-[9px] opacity-40 hover:opacity-100 hover:text-red-500 transition-all"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-sage/5 border-t border-espresso/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="label-caps opacity-60">Total</span>
                  <span className="font-serif text-3xl">R{total}</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent border-b border-espresso/20 py-2 font-serif focus:border-sage outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent border-b border-espresso/20 py-2 font-serif focus:border-sage outline-none transition-colors"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <Send size={16} /> Send via WhatsApp
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
