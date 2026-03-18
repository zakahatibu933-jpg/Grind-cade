import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { generateCafeImage } from '../services/imageService';

interface AIGeneratedImageProps {
  prompt: string;
  alt: string;
  className?: string;
  fallbackUrl?: string;
}

const AIGeneratedImage: React.FC<AIGeneratedImageProps> = ({ 
  prompt, 
  alt, 
  className = "", 
  fallbackUrl = "https://picsum.photos/seed/cafe/1200/800" 
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchImage = async () => {
      setIsLoading(true);
      try {
        const url = await generateCafeImage(prompt);
        if (isMounted) {
          if (url) {
            setImageUrl(url);
          } else {
            setError(true);
          }
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(true);
          setIsLoading(false);
        }
      }
    };

    fetchImage();
    return () => { isMounted = false; };
  }, [prompt]);

  return (
    <div className={`relative overflow-hidden bg-espresso/5 ${className}`}>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-8 h-8 border-2 border-sage/30 border-t-sage rounded-full animate-spin" />
          </motion.div>
        ) : (
          <motion.img
            key="image"
            src={error ? fallbackUrl : (imageUrl || fallbackUrl)}
            alt={alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIGeneratedImage;
