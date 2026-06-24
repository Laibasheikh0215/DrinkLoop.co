import React from 'react';
import { motion } from 'framer-motion';

const SteamEffect = () => {
  const steamLines = [
    { left: '15%', delay: 0, duration: 4 },
    { left: '35%', delay: 1, duration: 3.5 },
    { left: '55%', delay: 0.5, duration: 4.5 },
    { left: '75%', delay: 1.5, duration: 3.8 },
    { left: '25%', delay: 2, duration: 4.2 },
    { left: '65%', delay: 0.8, duration: 3.9 },
    { left: '45%', delay: 1.8, duration: 4.1 },
    { left: '85%', delay: 0.3, duration: 4.3 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {steamLines.map((steam, index) => (
        <motion.div
          key={index}
          className="absolute bottom-0 w-0.5 bg-gradient-to-t from-gold-400/10 to-transparent"
          style={{
            left: steam.left,
            height: '200px',
          }}
          animate={{
            y: ['100%', '-100%'],
            opacity: [0, 1, 0],
            scaleX: [0.5, 2, 0.5],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: steam.duration,
            delay: steam.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default SteamEffect;