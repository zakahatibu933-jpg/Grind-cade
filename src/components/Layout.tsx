import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, ShoppingBag, Instagram, Coffee, MapPin, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../CartContext';
import { WHATSAPP_NUMBER } from '../constants';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart, total, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, clearCart } = useCart();
  const location = useLocation();

  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsNavScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsSubmitting(true);

    try {
      const orderData = {
        name: orderName,
        phone: orderPhone,
        items: cart.map(i => ({ name: i.name, price: i.price, quantity: i.quantity, note: i.note || '' })),
        total,
        status: 'pending',
        timestamp: serverTimestamp(),
      };

      // 1. Save to Firestore
      await addDoc(collection(db, 'orders'), orderData);

      // 2. Format WhatsApp message
      const itemsList = cart.map(i => `• ${i.name} x${i.quantity} — R${i.numericPrice * i.quantity}${i.note ? ` (${i.note})` : ''}`).join('\n');
      const message = `Hi, I'd like to place an order:\n\n${itemsList}\n\nTotal: R${total}\nName: ${orderName}\nPhone: ${orderPhone}`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      // 3. Open WhatsApp
      window.open(whatsappUrl, '_blank');

      // 4. Reset
      toast.success('Your order has been sent!');
      clearCart();
      setIsCartOpen(false);
      setOrderName('');
      setOrderPhone('');
    } catch (error) {
      console.error('Order error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-sage/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isNavScrolled ? 'bg-cream/80 backdrop-blur-xl py-4 border-b border-espresso/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="font-serif text-2xl tracking-tight font-semibold">
            The Grind<span className="text-sage">.</span>
          </Link>

          <div className="hidden md:flex gap-10 items-center">
            <Link to="/menu" className="label-caps hover:text-sage transition-colors">Menu</Link>
            <Link to="/about" className="label-caps hover:text-sage transition-colors">About</Link>
            <Link to="/find-us" className="label-caps hover:text-sage transition-colors">Find Us</Link>
            <Link to="/order-online" className="btn-primary py-2 px-5 text-[11px]">Order Online</Link>
            <button onClick={() => setIsCartOpen(true)} className="relative hover:text-sage transition-colors">
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-sage text-cream text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-4 md:hidden">
             <button onClick={() => setIsCartOpen(true)} className="relative">
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-sage text-cream text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
            <button onClick={() => setIsMobileMenuOpen(true)}><MenuIcon size={24} /></button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-[100] bg-cream flex flex-col p-8">
            <div className="flex justify-between items-center mb-12">
              <div className="font-serif text-2xl font-semibold">The Grind<span className="text-sage">.</span></div>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-8">
              <Link to="/" className="font-serif text-4xl" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/menu" className="font-serif text-4xl" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
              <Link to="/about" className="font-serif text-4xl" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link to="/find-us" className="font-serif text-4xl" onClick={() => setIsMobileMenuOpen(false)}>Find Us</Link>
              <Link to="/order-online" className="font-serif text-4xl" onClick={() => setIsMobileMenuOpen(false)}>Order Online</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-espresso/40 backdrop-blur-sm z-[110]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-[120] shadow-2xl flex flex-col">
              <div className="p-8 border-b border-espresso/5 flex justify-between items-center">
                <h2 className="font-serif text-3xl">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 no-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <ShoppingBag size={48} strokeWidth={1} className="mb-4" />
                    <p className="font-serif italic text-xl">Your order is empty.</p>
                    <button onClick={() => setIsCartOpen(false)} className="mt-4 label-caps underline">Start Browsing</button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="flex-grow">
                          <div className="flex justify-between items-baseline mb-1">
                            <h4 className="font-serif text-xl">{item.name}</h4>
                            <span className="font-mono text-sm text-sage">R{item.numericPrice * item.quantity}</span>
                          </div>
                          {item.note && <p className="text-xs italic opacity-50 mb-2">"{item.note}"</p>}
                          <div className="flex items-center gap-4">
                            <div className="flex items-center border border-espresso/10">
                              <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-espresso/5"><Minus size={14} /></button>
                              <span className="px-3 font-mono text-sm">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-espresso/5"><Plus size={14} /></button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-espresso/30 hover:text-espresso transition-colors"><Trash2 size={16} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 border-t border-espresso/5 bg-sage/5">
                  <div className="flex justify-between items-baseline mb-8">
                    <span className="label-caps opacity-50">Total</span>
                    <span className="font-serif text-3xl">R{total}</span>
                  </div>

                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    <input required type="text" placeholder="Your Name" value={orderName} onChange={e => setOrderName(e.target.value)} className="w-full bg-cream border border-espresso/10 px-4 py-3 font-sans focus:outline-none focus:border-sage transition-colors" />
                    <input required type="tel" placeholder="Phone Number" value={orderPhone} onChange={e => setOrderPhone(e.target.value)} className="w-full bg-cream border border-espresso/10 px-4 py-3 font-sans focus:outline-none focus:border-sage transition-colors" />
                    <button disabled={isSubmitting} type="submit" className="btn-primary w-full py-4 disabled:opacity-50">
                      {isSubmitting ? 'Sending...' : 'Send via WhatsApp'}
                    </button>
                    <p className="text-[10px] text-center opacity-40 uppercase tracking-widest">Payment happens in-store</p>
                  </form>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>{children}</main>

      {/* Footer */}
      <footer className="py-20 bg-espresso text-cream/80 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="mb-12">
            <div className="font-serif text-4xl text-cream mb-4">The Grind<span className="text-sage">.</span></div>
            <p className="label-caps tracking-[0.2em] opacity-40">Morning starts here</p>
          </div>

          <div className="flex gap-8 mb-12">
            <a href="https://instagram.com/thegrind_322" target="_blank" rel="noopener" className="hover:text-sage transition-colors"><Instagram size={20} /></a>
            <a href="#menu" className="hover:text-sage transition-colors"><Coffee size={20} /></a>
            <a href="#find-us" className="hover:text-sage transition-colors"><MapPin size={20} /></a>
          </div>

          <div className="w-full h-[1px] bg-cream/10 mb-12" />

          <div className="flex flex-col md:flex-row justify-between w-full gap-8 text-[13px] font-mono uppercase tracking-widest opacity-40">
            <div>© {new Date().getFullYear()} The Grind Café. All Rights Reserved.</div>
            <div className="flex gap-8">
              <Link to="/dashboard" className="hover:text-cream transition-colors">Owner Dashboard</Link>
              <a href="#" className="hover:text-cream transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
