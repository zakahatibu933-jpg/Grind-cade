import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, ChevronRight, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import AIGeneratedImage from '../components/AIGeneratedImage';
import { CAFE_IMAGE_PROMPTS } from '../services/imageService';

const BotanicalElement = ({ className, delay = 0 }: { className?: string, delay?: number }) => (
  <motion.div 
    className={`absolute pointer-events-none opacity-10 ${className}`}
    initial={{ rotate: -10, opacity: 0 }}
    whileInView={{ rotate: 0, opacity: 0.1 }}
    transition={{ duration: 1.5, delay, ease: "easeOut" }}
  >
    <Leaf size={120} strokeWidth={1} />
  </motion.div>
);

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <AIGeneratedImage 
            prompt={CAFE_IMAGE_PROMPTS.HERO} 
            alt="The Grind Cafe Interior" 
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-espresso/40 backdrop-blur-[2px]" />
        </div>

        <BotanicalElement className="top-20 -left-10" delay={0.2} />
        <BotanicalElement className="bottom-20 -right-10 rotate-180" delay={0.4} />
        
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="text-center max-w-3xl z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="label-caps text-cream mb-6">Salt River • Cape Town</div>
            <h1 className="text-[64px] md:text-[92px] leading-[0.9] mb-8 tracking-tight text-cream">
              Morning starts <br /> <span className="italic font-light">here.</span>
            </h1>
            <p className="text-lg md:text-xl text-cream/80 mb-10 max-w-xl mx-auto font-sans font-light">
              A warm, organic neighbourhood gem serving artisan breakfast and coffee in the heart of Salt River.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/menu" className="btn-primary w-full sm:w-auto bg-cream text-espresso hover:bg-sage hover:text-cream">View Menu</Link>
              <Link to="/find-us" className="btn-outline w-full sm:w-auto border-cream/30 text-cream hover:border-cream hover:text-cream">Find Us</Link>
            </div>
          </motion.div>

          <motion.div 
            className="mt-16 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="w-12 h-[1px] bg-cream/20" />
            <div className="label-caps text-[10px] text-cream/40">Strictly Halaal Certified</div>
            <div className="w-12 h-[1px] bg-cream/20" />
          </motion.div>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-[1px] h-12 bg-cream/20" />
        </motion.div>
      </section>

      {/* Stats Strip */}
      <section className="py-24 bg-sage/5 border-y border-espresso/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
          <div className="text-center">
            <div className="font-serif text-[42px] leading-none mb-2">07:00</div>
            <div className="label-caps opacity-60">Breakfast Starts</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-[42px] leading-none mb-2">100%</div>
            <div className="label-caps opacity-60">Strictly Halaal</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-[42px] leading-none mb-2">322</div>
            <div className="label-caps opacity-60">Victoria Road</div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-[52px] mb-8 leading-tight">Crafted with care, <br /> <span className="italic">always.</span></h2>
            <p className="text-lg opacity-70 mb-10 font-light">
              The Grind started with a simple idea — a place in Salt River where the neighbourhood could sit down, breathe, and eat something made with care.
            </p>
            <Link to="/about" className="btn-outline inline-flex items-center gap-2">
              Our Story <ChevronRight size={16} />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative aspect-square overflow-hidden group rounded-2xl">
            <AIGeneratedImage 
              prompt={CAFE_IMAGE_PROMPTS.ABOUT} 
              alt="Café Interior" 
              className="w-full h-full group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-espresso/20 group-hover:bg-espresso/10 transition-colors duration-500" />
          </motion.div>
        </div>
      </section>

      {/* Halaal Badge Section */}
      <section className="py-24 bg-espresso text-cream text-center relative overflow-hidden">
        <div className="max-w-xl mx-auto px-6">
          <motion.div className="mb-8 inline-block p-4 border border-cream/20 rounded-full" whileInView={{ scale: [1, 0.9, 1] }} transition={{ duration: 0.5 }}>
            <UtensilsCrossed size={48} strokeWidth={1} />
          </motion.div>
          <h3 className="text-4xl mb-4 italic">Strictly Halaal Certified</h3>
          <p className="opacity-70 font-light text-[15px]">
            We take pride in our heritage and commitment to quality. Every ingredient is carefully sourced to ensure a 100% Halaal dining experience.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
