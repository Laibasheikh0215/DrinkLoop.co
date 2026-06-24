import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Clock } from 'lucide-react';

const MenuCard = ({ item }) => {
  const getBadgeColor = (badge) => {
    const colors = {
      'Popular': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Best Seller': 'bg-gold-400/20 text-gold-400 border-gold-400/30',
      'New': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Fresh': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Seasonal': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Classic': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Kids Favorite': 'bg-pink-500/20 text-pink-400 border-pink-500/30'
    };
    return colors[badge] || 'bg-white/10 text-white/70 border-white/20';
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group bg-gradient-to-br from-white/5 to-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-400/50 transition-all duration-300 shadow-xl"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-transparent to-transparent"></div>
        
        {/* Badge */}
        {item.badge && (
          <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${getBadgeColor(item.badge)}`}>
            {item.badge}
          </div>
        )}
        
        {/* Price Badge */}
        <div className="absolute bottom-3 right-3 px-4 py-1.5 rounded-full bg-gold-400/90 backdrop-blur-sm text-coffee-900 font-bold text-sm">
          {item.price}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold group-hover:text-gold-400 transition-colors">
            {item.name}
          </h3>
        </div>
        <p className="text-white/60 text-sm leading-relaxed">
          {item.description}
        </p>
        <div className="mt-3 flex items-center gap-2 text-gold-400/40">
          <Sparkles className="w-3 h-3" />
          <Sparkles className="w-3 h-3" />
          <Sparkles className="w-3 h-3" />
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;