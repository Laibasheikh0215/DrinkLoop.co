import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Users, Award, Leaf } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Coffee />, value: '10+', label: 'Coffee Varieties' },
    { icon: <Users />, value: '5K+', label: 'Happy Customers' },
    { icon: <Award />, value: '15', label: 'Awards Won' },
    { icon: <Leaf />, value: '100%', label: 'Sustainable' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              About <span className="text-gradient">DrinkLoop.co</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Crafting exceptional coffee experiences since day one
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-display font-bold">
                More Than Just <span className="text-gradient">Coffee</span>
              </h2>
              <p className="text-white/70 leading-relaxed">
                At DrinkLoop.co, we believe that every cup of coffee tells a story. 
                Our journey began with a simple passion for creating the perfect brew 
                and has evolved into a celebration of coffee culture.
              </p>
              <p className="text-white/70 leading-relaxed">
                From sourcing the finest beans to roasting them to perfection, 
                we ensure every step of the process reflects our commitment to quality 
                and sustainability.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400">
                  <span className="text-2xl">∞</span>
                </div>
                <div>
                  <p className="font-semibold">The Infinity Promise</p>
                  <p className="text-sm text-white/60">Endless passion for quality</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl glass-effect text-center hover:scale-105 transition-transform"
                >
                  <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center text-gold-400 mx-auto mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gold-400">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;