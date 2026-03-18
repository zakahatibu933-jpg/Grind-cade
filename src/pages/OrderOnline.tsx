import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ShoppingBag, Send } from 'lucide-react';
import { MENU, WHATSAPP_NUMBER } from '../constants';
import { useCart } from '../CartContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

const OrderOnline: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Breakfast');
  const { cart, addToCart, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['Breakfast', 'Hot Beverages', 'Cold Beverages'];
  const filteredItems = MENU.filter(item => {
    if (activeCategory === 'Breakfast') return item.category === 'breakfast';
    if (activeCategory === 'Hot Beverages') return item.category === 'hot';
    if (activeCategory === 'Cold Beverages') return item.category === 'cold';
    return false;
  });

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
      alert("Your order has been sent. The Grind will confirm via WhatsApp shortly.");
    } catch (error) {
      console.error("Order submission error:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            className="text-[64px] md:text-[82px] mb-4 leading-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Order Online
          </motion.h1>
          <p className="label-caps opacity-50 tracking-[0.2em]">Freshly Made • Delivered to your table</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="flex gap-8 mb-12 border-b border-espresso/10 overflow-x-auto no-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`pb-4 label-caps text-[13px] whitespace-nowrap relative transition-colors duration-300 ${
                    activeCategory === category ? 'text-espresso' : 'text-espresso/40 hover:text-espresso/60'
                  }`}
                >
                  {category}
                  {activeCategory === category && (
                    <motion.div 
                      layoutId="activeCategoryOrder"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-sage"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {filteredItems.map((item, idx) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, duration: 0.6 }}
                      className="p-6 border border-espresso/5 hover:border-espresso/20 transition-all duration-300 group"
                    >
                      <div className="flex justify-between items-baseline mb-2">
                        <h3 className="text-xl font-serif">{item.name}</h3>
                        <span className="font-mono text-sm text-sage">R{item.numericPrice}</span>
                      </div>
                      <p className="text-sm opacity-60 italic font-serif mb-6">{item.description}</p>
                      <button 
                        onClick={() => addToCart(item)}
                        className="btn-outline w-full py-2 text-[11px] flex items-center justify-center gap-2 group-hover:bg-espresso group-hover:text-cream"
                      >
                        <Plus size={14} /> Add to Order
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 p-8 bg-sage/5 border border-espresso/5">
              <div className="flex items-center gap-3 mb-8">
                <ShoppingBag size={20} className="text-sage" />
                <h2 className="font-serif text-2xl">Order Summary</h2>
              </div>

              <div className="space-y-6 mb-12">
                {cart.length === 0 ? (
                  <p className="font-serif italic opacity-40 text-center py-12">Your order is empty</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h4 className="font-serif">{item.name}</h4>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center border border-espresso/10">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1"><Minus size={12} /></button>
                            <span className="px-2 font-mono text-[10px]">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1"><Plus size={12} /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="label-caps text-[9px] opacity-40 hover:opacity-100">Remove</button>
                        </div>
                      </div>
                      <span className="font-mono text-sm">R{item.numericPrice * item.quantity}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-espresso/10 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="label-caps opacity-60">Total</span>
                  <span className="font-serif text-3xl">R{total}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 font-serif focus:border-sage outline-none transition-colors"
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 font-serif focus:border-sage outline-none transition-colors"
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting || cart.length === 0}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderOnline;
