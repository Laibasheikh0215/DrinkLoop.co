import React from 'react';
import { motion } from 'framer-motion';

const CategoryHeader = ({ category }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-8"
    >
      <div className="relative rounded-2xl overflow-hidden h-48 md:h-56">
        <img 
          src={category.image} 
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/90 to-coffee-900/50 flex items-center">
          <div className="px-6 md:px-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{category.icon}</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                {category.name}
              </h2>
            </div>
            <p className="text-white/70 text-sm md:text-base max-w-xl">
              {category.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryHeader;