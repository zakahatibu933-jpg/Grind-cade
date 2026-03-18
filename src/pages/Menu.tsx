import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';
import { BREAKFAST_MENU, HOT_BEVERAGES, COLD_BEVERAGES } from '../constants';
import { MenuItem } from '../types';
import { Plus } from 'lucide-react';
import AIGeneratedImage from '../components/AIGeneratedImage';
import { CAFE_IMAGE_PROMPTS } from '../services/imageService';

const MenuPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'breakfast' | 'hot' | 'cold'>('breakfast');
  const { addToCart } = useCart();

  const menuItems = activeTab === 'breakfast' ? BREAKFAST_MENU : activeTab === 'hot' ? HOT_BEVERAGES : COLD_BEVERAGES;

  return (
    <div className="pt-32 pb-32 px-6 md:px-12 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            className="text-[52px] md:text-[64px] mb-4"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            The Menu
          </motion.h1>
          <p className="label-caps opacity-50 tracking-[0.2em]">Artisan Flavours • Local Heart</p>
        </div>

        {/* Ambient Image */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-20 aspect-video md:aspect-[21/9] overflow-hidden bg-sage/5 rounded-2xl">
          <AIGeneratedImage 
            prompt={CAFE_IMAGE_PROMPTS.BREAKFAST} 
            alt="Breakfast Flatlay" 
            className="w-full h-full"
          />
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-8 mb-16 border-b border-espresso/10">
          {(['breakfast', 'hot', 'cold'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 label-caps text-[13px] relative transition-colors duration-300 ${
                activeTab === tab ? 'text-espresso' : 'text-espresso/40 hover:text-espresso/60'
              }`}
            >
              {tab === 'breakfast' ? 'Breakfast' : tab === 'hot' ? 'Hot Drinks' : 'Cold Drinks'}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-sage"
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="contents"
            >
              {menuItems.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.6 }}
                  className="group"
                >
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-2xl font-serif group-hover:text-sage transition-colors duration-300">
                      {item.name}
                    </h3>
                    <div className="flex-grow border-b border-dotted border-espresso/20 mx-4" />
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[15px] text-sage font-medium">{item.price}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="p-1 border border-espresso/10 hover:bg-espresso hover:text-cream transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  {item.description && (
                    <p className="text-[15px] opacity-60 italic font-serif leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
