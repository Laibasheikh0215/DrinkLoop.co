import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Sparkles, Heart } from 'lucide-react';

const FloatingCoffeeElements = () => {
  const elements = [
    {
      icon: <Coffee className="w-8 h-8" />,
      x: '10%',
      y: '15%',
      duration: 8,
      delay: 0,
      size: 'text-4xl'
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      x: '85%',
      y: '25%',
      duration: 10,
      delay: 1,
      size: 'text-3xl'
    },
    {
      icon: <Coffee className="w-12 h-12" />,
      x: '20%',
      y: '75%',
      duration: 9,
      delay: 2,
      size: 'text-5xl'
    },
    {
      icon: <Coffee className="w-7 h-7" />,
      x: '75%',
      y: '80%',
      duration: 11,
      delay: 0.5,
      size: 'text-3xl'
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      x: '50%',
      y: '10%',
      duration: 7,
      delay: 1.5,
      size: 'text-2xl'
    },
    {
      icon: <Sparkles className="w-4 h-4" />,
      x: '30%',
      y: '45%',
      duration: 6,
      delay: 2.5,
      size: 'text-xl'
    },
    {
      icon: <Heart className="w-5 h-5" />,
      x: '70%',
      y: '50%',
      duration: 8,
      delay: 3,
      size: 'text-2xl'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      x: '90%',
      y: '60%',
      duration: 9,
      delay: 1,
      size: 'text-2xl'
    },
    {
      icon: <Coffee className="w-5 h-5" />,
      x: '5%',
      y: '50%',
      duration: 12,
      delay: 0.8,
      size: 'text-2xl'
    },
    {
      icon: <Coffee className="w-9 h-9" />,
      x: '60%',
      y: '70%',
      duration: 10,
      delay: 2,
      size: 'text-4xl'
    }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {elements.map((el, index) => (
        <motion.div
          key={index}
          className={`absolute ${el.size} text-gold-400/20`}
          style={{ 
            left: el.x, 
            top: el.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0, -20, 0],
            rotate: [0, 10, -10, 5, 0],
            scale: [1, 1.1, 0.9, 1.05, 1],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {el.icon}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingCoffeeElements;