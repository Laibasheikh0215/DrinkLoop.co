import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Heart, Users, Sparkles } from 'lucide-react';
import AnimatedCoffeeBg from '../components/AnimatedCoffeeBg';
import FloatingCoffeeElements from '../components/FloatingCoffeeElements';
import SteamEffect from '../components/SteamEffect';
import CoffeeBeanScatter from '../components/CoffeeBeanScatter';

const Story = () => {
  const timeline = [
    {
      year: '2018',
      title: 'The Beginning',
      description: 'DrinkLoop.co started as a small coffee cart in the heart of the city, serving freshly brewed coffee to early morning commuters.',
      icon: <Coffee />,
      position: 'left'
    },
    {
      year: '2020',
      title: 'Finding Our Identity',
      description: 'We discovered our signature blend and the infinity symbol became our identity, representing endless passion for quality coffee.',
      icon: <Heart />,
      position: 'right'
    },
    {
      year: '2022',
      title: 'Expanding Horizons',
      description: 'Our community grew beyond expectations, leading us to open our first flagship store and introduce our pastry and cookie line.',
      icon: <Users />,
      position: 'left'
    },
    {
      year: '2024',
      title: 'A New Chapter',
      description: 'Today, DrinkLoop.co stands as a testament to our commitment to excellence, sustainability, and the art of coffee making.',
      icon: <Sparkles />,
      position: 'right'
    }
  ];

  // Variants for animations
  const cardVariants = {
    hidden: (position) => ({
      opacity: 0,
      x: position === 'left' ? -80 : 80,
      y: 30,
      scale: 0.9,
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.8,
      }
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 200,
      }
    }
  };

  const nodeVariants = {
    hidden: {
      scale: 0,
      rotate: -180,
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150,
        delay: 0.3,
      }
    },
    hover: {
      scale: 1.3,
      rotate: 180,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
          {/* Coffee Pattern Overlay */}
          <div className="absolute inset-0 bg-pattern opacity-20"></div>
          
          {/* Animated Coffee Particles */}
          <AnimatedCoffeeBg />
          
          {/* Floating Coffee Elements */}
          <FloatingCoffeeElements />
          
          {/* Steam Effect */}
          <SteamEffect />
          
          {/* Coffee Bean Scatter */}
          <CoffeeBeanScatter />
        </div>
      </div>

      {/* Content */}
      <section className="relative z-10 section-padding">
        <div className="container-custom mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-6xl text-gold-400 mb-4"
            >
              ∞
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">
              Our <span className="text-gradient">Story</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-white/80 max-w-2xl mx-auto text-lg backdrop-blur-sm bg-coffee-900/30 p-4 rounded-2xl border border-white/10"
            >
              The journey of passion, quality, and community
            </motion.p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline line with glow effect */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full">
                <div className="absolute inset-0 bg-gradient-to-b from-gold-400/60 via-gold-400/30 to-gold-400/10"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-gold-400 shadow-lg shadow-gold-400/50 animate-pulse"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-gold-400 shadow-lg shadow-gold-400/50 animate-pulse"></div>
                
                {/* Animated line dots */}
                {[0.25, 0.5, 0.75].map((pos, i) => (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-gold-400/40"
                    style={{ top: `${pos * 100}%` }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </div>
              
              {timeline.map((item, index) => {
                const isLeft = item.position === 'left';
                const isEven = index % 2 === 0;
                // Alternate vertical offset for zigzag effect
                const yOffset = isEven ? 0 : 40;
                
                return (
                  <motion.div
                    key={index}
                    custom={item.position}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className={`relative flex items-start mb-24 ${
                      isLeft ? 'flex-row' : 'flex-row-reverse'
                    }`}
                    style={{ marginTop: index > 0 ? `${yOffset}px` : 0 }}
                  >
                    {/* Card */}
                    <motion.div 
                      className={`w-[42%] ${isLeft ? 'pr-8' : 'pl-8'}`}
                      variants={cardVariants}
                      custom={item.position}
                      whileHover="hover"
                    >
                      <motion.div
                        className={`backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/10 rounded-3xl p-8 shadow-2xl hover:shadow-gold-400/20 transition-all duration-300 relative overflow-hidden group ${
                          isLeft ? 'text-right' : 'text-left'
                        }`}
                      >
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-400/0 via-gold-400/5 to-gold-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Year Badge */}
                        <motion.div
                          className={`inline-block px-4 py-1 rounded-full bg-gold-400/20 border border-gold-400/30 text-gold-400 font-bold text-sm mb-3 ${
                            isLeft ? 'float-right ml-2' : 'float-left mr-2'
                          }`}
                          whileHover={{ scale: 1.1 }}
                        >
                          {item.year}
                        </motion.div>
                        
                        <div className="clear-both"></div>
                        
                        {/* Title with icon */}
                        <div className={`flex items-center gap-3 mb-3 ${
                          isLeft ? 'justify-end' : 'justify-start'
                        }`}>
                          <h3 className="text-2xl font-bold text-white group-hover:text-gold-400 transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-gold-400 text-xl group-hover:scale-125 transition-transform">
                            {item.icon}
                          </span>
                        </div>
                        
                        <p className="text-white/70 leading-relaxed">
                          {item.description}
                        </p>
                        
                        {/* Decorative line */}
                        <motion.div 
                          className={`h-0.5 w-12 bg-gradient-to-r from-gold-400/50 to-transparent mt-4 ${
                            isLeft ? 'ml-auto' : 'mr-auto'
                          }`}
                          initial={{ width: 0 }}
                          whileInView={{ width: 48 }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                        />
                      </motion.div>
                    </motion.div>
                    
                    {/* Timeline Node */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                      <motion.div
                        variants={nodeVariants}
                        whileHover="hover"
                        className="w-20 h-20 rounded-full bg-gradient-to-br from-coffee-800 to-coffee-900 border-4 border-gold-400 flex items-center justify-center text-gold-400 shadow-2xl shadow-gold-400/30 backdrop-blur-sm"
                      >
                        <span className="text-2xl group-hover:scale-125 transition-transform">
                          {item.icon}
                        </span>
                      </motion.div>
                    </div>
                    
                    {/* Empty space for right side */}
                    <div className="w-[42%]"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Infinity Promise Section with Animation */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="text-center mt-20 p-12 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-gold-400/10 via-transparent to-gold-400/5 border border-gold-400/20 relative overflow-hidden group"
          >
            {/* Animated background for promise section */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 opacity-10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold-400/30 via-transparent to-gold-400/30"></div>
            </motion.div>
            
            <div className="relative z-10">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-8xl text-gold-400 mb-4 inline-block group-hover:scale-110 transition-transform"
              >
                ∞
              </motion.div>
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-3 text-gradient group-hover:scale-105 transition-transform">
                The Infinity Promise
              </h3>
              <motion.p 
                className="text-white/80 max-w-2xl mx-auto text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Our commitment to quality, sustainability, and community is infinite. 
                Every cup we serve carries this promise.
              </motion.p>
              
              {/* Decorative coffee beans around */}
              <div className="absolute -top-5 -right-5 text-gold-400/10 text-6xl">☕</div>
              <div className="absolute -bottom-5 -left-5 text-gold-400/10 text-6xl">☕</div>
              <div className="absolute top-1/2 -right-10 text-gold-400/5 text-4xl">☕</div>
              <div className="absolute top-1/2 -left-10 text-gold-400/5 text-4xl">☕</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Story;