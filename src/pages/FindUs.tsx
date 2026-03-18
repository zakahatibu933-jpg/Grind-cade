import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, ChevronRight } from 'lucide-react';
import { GOOGLE_MAPS_KEY } from '../constants';
import AIGeneratedImage from '../components/AIGeneratedImage';
import { CAFE_IMAGE_PROMPTS } from '../services/imageService';

const FindUsPage: React.FC = () => {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_KEY}&q=322+Victoria+Rd,+Salt+River,+Cape+Town&zoom=16`;

  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            className="text-[52px] md:text-[64px] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Find Us
          </motion.h1>
          <div className="w-12 h-[1px] bg-espresso/20 mx-auto mb-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[52px] mb-8">Visit The Grind</h2>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-sage/10 text-sage rounded-full">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="label-caps mb-1">Address</div>
                  <p className="text-xl font-serif">322 Victoria Rd, Salt River, Cape Town</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-sage/10 text-sage rounded-full">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="label-caps mb-1">Phone</div>
                  <p className="text-xl font-serif">078 217 1542</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-3 bg-sage/10 text-sage rounded-full">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="label-caps mb-1">Email</div>
                  <p className="text-xl font-serif">thegrind322@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-3 bg-sage/10 text-sage rounded-full">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="label-caps mb-1">Hours</div>
                  <p className="text-xl font-serif">Mon – Sat: 07:00 – 11:00 (Breakfast)</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=322+Victoria+Rd,+Salt+River,+Cape+Town" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                Get Directions <ChevronRight size={16} />
              </a>
              <a 
                href="https://instagram.com/thegrind_322" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2"
              >
                <Instagram size={18} /> Instagram
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="relative aspect-square md:aspect-video lg:aspect-square bg-sage/10 overflow-hidden group rounded-2xl"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {GOOGLE_MAPS_KEY ? (
              <iframe
                title="The Grind Café Location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }}
                src={mapUrl}
                allowFullScreen
              />
            ) : (
              <AIGeneratedImage 
                prompt={CAFE_IMAGE_PROMPTS.STOREFRONT} 
                alt="Café Exterior" 
                className="w-full h-full group-hover:scale-105 transition-transform duration-1000"
              />
            )}
            <div className="absolute inset-0 bg-espresso/20 group-hover:bg-espresso/10 transition-colors duration-500 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FindUsPage;
