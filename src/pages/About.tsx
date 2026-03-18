import React from 'react';
import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';
import AIGeneratedImage from '../components/AIGeneratedImage';
import { CAFE_IMAGE_PROMPTS } from '../services/imageService';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            className="text-[52px] md:text-[64px] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Story
          </motion.h1>
          <div className="w-12 h-[1px] bg-espresso/20 mx-auto mb-8" />
        </div>

        {/* Section 1: The Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl mb-6 italic">The Origin</h2>
            <p className="text-lg opacity-70 font-light leading-relaxed">
              The Grind started with a simple idea — a place in Salt River where the neighbourhood could sit down, breathe, and eat something made with care. We're part of Victoria Road, and proud of it.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative aspect-square overflow-hidden rounded-2xl">
            <AIGeneratedImage 
              prompt="A close-up, warm photo of a barista's hands preparing a perfect latte in a modern cafe. Artisanal feel." 
              alt="Hands with Coffee" 
              className="w-full h-full"
            />
          </motion.div>
        </div>

        {/* Section 2: The Space */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32 flex-row-reverse">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative aspect-square overflow-hidden md:order-2 rounded-2xl">
            <AIGeneratedImage 
              prompt={CAFE_IMAGE_PROMPTS.ABOUT} 
              alt="Interior Detail" 
              className="w-full h-full"
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="md:order-1">
            <h2 className="text-3xl mb-6 italic">The Space</h2>
            <p className="text-lg opacity-70 font-light leading-relaxed">
              Think dark wood tables, botanical illustrations, and the soft glow of morning light. This is what makes a café an experience, not just a meal.
            </p>
          </motion.div>
        </div>

        {/* Section 3: Commitment */}
        <div className="bg-sage/5 p-12 md:p-20 text-center mb-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex items-center justify-center">
            <Leaf size={300} strokeWidth={0.5} />
          </div>
          <h2 className="text-3xl mb-12 italic">Our Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="label-caps text-sage mb-4">Strictly Halaal</div>
              <p className="opacity-70 font-light">Certified, always. We take pride in our heritage and quality.</p>
            </div>
            <div>
              <div className="label-caps text-sage mb-4">Made to Order</div>
              <p className="opacity-70 font-light">Fresh, made-to-order food. Nothing sitting under a heat lamp.</p>
            </div>
          </div>
        </div>

        {/* Section 4: The Face */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xl font-serif italic opacity-60 mb-8">
            "The Grind is run by Zaka, who opened the doors because Salt River deserved somewhere like this."
          </p>
          <div className="label-caps opacity-40">— Founder</div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
