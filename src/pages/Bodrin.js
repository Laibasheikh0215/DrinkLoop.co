import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Heart, Users, Award, Leaf, ChevronDown } from 'lucide-react';
import Scene from '../components/3D/Scene';

const Bodrin = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cupPosition, setCupPosition] = useState('top-right');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight * 1.5;
      const progress = Math.min(scrollY / maxScroll, 1);
      setScrollProgress(progress);
      
      const windowHeight = window.innerHeight;
      const scrollPercent = scrollY / windowHeight;
      
      // Cup moves from top-right to center-bottom
      if (scrollPercent < 0.3) {
        setCupPosition('top-right');
      } else if (scrollPercent < 0.6) {
        setCupPosition('moving');
      } else if (scrollPercent < 0.9) {
        setCupPosition('center-bottom');
      } else {
        setCupPosition('fading');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCupStyle = () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    switch(cupPosition) {
      case 'top-right':
        return {
          transform: 'translate(30%, -50%) scale(1) rotate(0deg)',
          opacity: 1,
          top: '15%',
          right: '5%',
          position: 'fixed',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        };
      case 'moving':
        const progress = Math.min((scrollY / windowHeight - 0.3) / 0.3, 1);
        const translateX = 30 - (progress * 60);
        const translateY = -50 + (progress * 80);
        const scale = 1 + (progress * 0.3);
        return {
          transform: `translate(${translateX}%, ${translateY}%) scale(${scale}) rotate(${progress * 10}deg)`,
          opacity: 1,
          top: `${15 + progress * 40}%`,
          right: `${5 - progress * 20}%`,
          position: 'fixed',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        };
      case 'center-bottom':
        return {
          transform: 'translate(-50%, 0%) scale(1.3) rotate(5deg)',
          opacity: 1,
          top: '70%',
          left: '50%',
          position: 'fixed',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        };
      case 'fading':
        return {
          transform: 'translate(-50%, 0%) scale(1.3) rotate(5deg)',
          opacity: 0.3,
          top: '70%',
          left: '50%',
          position: 'fixed',
          transition: 'opacity 0.5s ease'
        };
      default:
        return {
          transform: 'translate(30%, -50%) scale(1) rotate(0deg)',
          opacity: 1,
          top: '15%',
          right: '5%',
          position: 'fixed'
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      {/* Floating Coffee Cup - BODRIN Style */}
      <motion.div 
        className="fixed z-50 hidden lg:block"
        style={getCupStyle()}
      >
        <div className="relative w-[300px] h-[300px]">
          {/* Decorative rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[280px] h-[280px] rounded-full border-2 border-gold-400/10 animate-spin-slow"></div>
            <div className="absolute w-[200px] h-[200px] rounded-full border-2 border-gold-400/5 animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
          </div>
          <div className="relative z-10">
            <Scene />
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container-custom mx-auto px-4 md:px-8 py-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center pt-20 md:pt-16 pb-12"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-6xl text-gold-400 mb-4 inline-block"
          >
            ∞
          </motion.div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-4">
            BODRIN
          </h1>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gold-400 mb-6">
            Открой для себя превосходный вкус в каждом глотке!
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            У нас все – от простого напитка, а до суперпреподавателя. Мы предлагаем вам разнообразные напитки, которые помогут вам найти что-то особенное.
          </p>
        </motion.div>

        {/* Coffee Selection Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-8 text-center">
            Выбор коктейля
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Сырный', price: '130 р.', desc: 'Бодрин с сыром.', icon: '🧀' },
              { name: 'Латте', price: '140 р.', desc: 'Бодрин с латтой.', icon: '☕' },
              { name: 'Молоко', price: '140 р.', desc: 'Бодрин с молоком.', icon: '🥛' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 rounded-2xl glass-effect hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                  {item.name}
                </h4>
                <p className="text-gold-400 font-bold text-lg">{item.price}</p>
                <p className="text-white/60 text-sm mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* BODRIN Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-8 text-center">
            BODRIN это
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                icon: <Coffee className="w-8 h-8" />, 
                title: 'Высокое количество зерна', 
                desc: 'Бодрин с высоким содержанием зерна.' 
              },
              { 
                icon: <Heart className="w-8 h-8" />, 
                title: 'Атмосфера вдохновения и уюта', 
                desc: 'Бодрин с атмосферой вдохновения и уюта.' 
              },
              { 
                icon: <Users className="w-8 h-8" />, 
                title: 'Узнай какой кофе подходит тебе больше всего', 
                desc: 'Бодрин подходит всем.' 
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl glass-effect hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-gold-400 mb-4">{feature.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-white/60 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Individual Approach */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="p-8 rounded-3xl glass-effect border border-gold-400/20 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
              Индивидуальный подход к каждому гостю
            </h3>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <span className="px-4 py-2 bg-gold-400/10 rounded-full text-gold-400 border border-gold-400/20">
                Профессиональная каша бориста
              </span>
              <span className="text-white/40">•</span>
              <span className="px-4 py-2 bg-gold-400/10 rounded-full text-gold-400 border border-gold-400/20">
                Бодрин с профессиональной кашей бориста
              </span>
            </div>
          </div>
        </motion.div>

        {/* Call Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="p-8 rounded-3xl bg-gradient-to-r from-gold-400/10 via-gold-400/5 to-transparent border border-gold-400/20 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Звонок
            </h3>
            <p className="text-white/60">Бодрин с звонком.</p>
            <button className="mt-4 px-8 py-3 bg-gold-400 text-coffee-900 rounded-full font-bold hover:bg-gold-500 transition-colors">
              Связаться с нами
            </button>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center pb-20"
        >
          <div className="inline-block p-8 rounded-3xl glass-effect border border-gold-400/20">
            <p className="text-xl text-white mb-4">
              Узнай какой кофе подходит тебе больше всего
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gold-400 text-coffee-900 rounded-full font-bold hover:bg-gold-500 transition-colors"
            >
              Пройти тест
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Scroll Progress Indicator */}
        <div className="fixed bottom-0 left-0 right-0 h-1 bg-white/5 z-50">
          <motion.div 
            className="h-full bg-gradient-to-r from-gold-400 to-gold-300"
            style={{ 
              width: `${scrollProgress * 100}%`,
              transition: 'width 0.1s ease-out'
            }}
          />
        </div>

        {/* Scroll to Top Button - BODRIN Style */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: scrollProgress > 0.3 ? 1 : 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 right-4 z-50 w-12 h-12 rounded-full bg-gold-400 text-coffee-900 flex items-center justify-center shadow-lg shadow-gold-400/30 hover:bg-gold-500 transition-all duration-300"
        >
          <ChevronDown className="w-6 h-6 transform rotate-180" />
        </motion.button>
      </div>
    </div>
  );
};

export default Bodrin;