import React from 'react';
import { motion } from 'framer-motion';

const CoffeeBeanScatter = () => {
  const beans = [
    { x: '10%', y: '20%', size: 20, delay: 0, duration: 15 },
    { x: '25%', y: '60%', size: 15, delay: 2, duration: 18 },
    { x: '40%', y: '30%', size: 25, delay: 4, duration: 20 },
    { x: '55%', y: '70%', size: 18, delay: 1, duration: 16 },
    { x: '70%', y: '25%', size: 22, delay: 3, duration: 19 },
    { x: '85%', y: '55%', size: 16, delay: 5, duration: 17 },
    { x: '15%', y: '85%', size: 24, delay: 2.5, duration: 21 },
    { x: '45%', y: '15%', size: 19, delay: 0.5, duration: 14 },
    { x: '65%', y: '90%', size: 21, delay: 3.5, duration: 22 },
    { x: '90%', y: '35%', size: 17, delay: 1.5, duration: 16 },
    { x: '5%', y: '45%', size: 23, delay: 4.5, duration: 19 },
    { x: '50%', y: '50%', size: 26, delay: 2, duration: 18 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {beans.map((bean, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: bean.x,
            top: bean.y,
            width: bean.size,
            height: bean.size * 0.7,
          }}
          animate={{
            y: [0, -20, 0, 20, 0],
            x: [0, 15, 0, -15, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg viewBox="0 0 100 70" className="w-full h-full">
            <ellipse 
              cx="50" 
              cy="35" 
              rx="45" 
              ry="28" 
              fill="rgba(214, 169, 73, 0.15)"
              stroke="rgba(214, 169, 73, 0.2)"
              strokeWidth="1.5"
            />
            <path 
              d="M 50 7 C 30 7, 15 20, 15 35 C 15 50, 30 63, 50 63" 
              fill="none"
              stroke="rgba(214, 169, 73, 0.15)"
              strokeWidth="1.5"
            />
            <path 
              d="M 50 7 C 70 7, 85 20, 85 35 C 85 50, 70 63, 50 63" 
              fill="none"
              stroke="rgba(214, 169, 73, 0.15)"
              strokeWidth="1.5"
            />
            <path 
              d="M 50 7 L 50 63" 
              stroke="rgba(214, 169, 73, 0.1)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default CoffeeBeanScatter;