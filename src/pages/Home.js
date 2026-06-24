import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Coffee, Cake, Cookie, Award, Users, Leaf, 
  ChevronDown, Star, Clock, ThumbsUp, Play, Pause,
  TrendingUp, Heart, Sparkles, Zap, Shield, Sun,
  MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube,
  ChefHat, ShoppingBag, Truck, Gift
} from 'lucide-react';
import Scene from '../components/3D/Scene';

const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeTab, setActiveTab] = useState('coffee');
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight * 2;
      const progress = Math.min(scrollY / maxScroll, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu categories with images
  const menuCategories = [
    {
      id: 'coffee',
      name: 'Coffee',
      icon: <Coffee className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=500&fit=crop',
      items: [
        { name: 'Espresso', price: '$3.50', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=300&fit=crop' },
        { name: 'Cappuccino', price: '$4.50', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=300&fit=crop' },
        { name: 'Latte', price: '$4.75', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=300&fit=crop' }
      ]
    },
    {
      id: 'pastry',
      name: 'Pastry',
      icon: <Cake className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=500&fit=crop',
      items: [
        { name: 'Croissant', price: '$3.00', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop' },
        { name: 'Pain au Chocolat', price: '$3.50', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop' },
        { name: 'Danish Pastry', price: '$3.25', image: 'https://images.unsplash.com/photo-1610508427396-0bc8788629d2?w=300&h=300&fit=crop' }
      ]
    },
    {
      id: 'cookies',
      name: 'Cookies',
      icon: <Cookie className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&h=500&fit=crop',
      items: [
        { name: 'Chocolate Chip', price: '$2.50', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop' },
        { name: 'Oatmeal Raisin', price: '$2.50', image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&h=300&fit=crop' },
        { name: 'Double Chocolate', price: '$3.00', image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&h=300&fit=crop' }
      ]
    }
  ];

  // Testimonials with images
  const testimonials = [
    {
      name: "Anna M.",
      role: "Coffee Lover",
      text: "Best coffee I've ever had! The atmosphere is amazing and the staff is incredibly friendly.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      name: "David K.",
      role: "Regular Customer",
      text: "DrinkLoop.co has become my second home. The pastries are to die for!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      name: "Sarah J.",
      role: "Food Blogger",
      text: "An unforgettable experience! The attention to detail in every cup is remarkable.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    }
  ];

  // Gallery images
  // Gallery images - High quality coffee and cafe images
const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop&q=80',
    title: 'Fresh Brewed Coffee',
    category: 'Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1517701604599-bb29b880090f?w=800&h=600&fit=crop&q=80',
    title: 'Cold Brew Delight',
    category: 'Cold Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=80',
    title: 'Coffee Art',
    category: 'Latte Art'
  },
  {
    url: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&h=600&fit=crop&q=80',
    title: 'Fresh Pastries',
    category: 'Pastry'
  },
  {
    url: 'https://images.unsplash.com/photo-1551030173-1227bcf6f1d3?w=800&h=600&fit=crop&q=80',
    title: 'Espresso Shot',
    category: 'Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop&q=80',
    title: 'Iced Latte',
    category: 'Cold Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&h=600&fit=crop&q=80',
    title: 'Hot Mocha',
    category: 'Hot Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&h=600&fit=crop&q=80',
    title: 'Latte Art Masterpiece',
    category: 'Latte Art'
  }
];

  // Features with images
  const features = [
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Premium Coffee",
      description: "Sourced from the finest beans worldwide, roasted to perfection",
      image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop",
      color: "from-amber-500/20 to-amber-700/20"
    },
    {
      icon: <Cake className="w-8 h-8" />,
      title: "Fresh Pastry",
      description: "Baked fresh daily with love and the finest ingredients",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop",
      color: "from-pink-500/20 to-pink-700/20"
    },
    {
      icon: <Cookie className="w-8 h-8" />,
      title: "Delicious Cookies",
      description: "Homemade recipes passed down through generations",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      color: "from-orange-500/20 to-orange-700/20"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Every item is crafted with passion and dedication",
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=300&fit=crop",
      color: "from-red-500/20 to-red-700/20"
    }
  ];

  // Stats
  const stats = [
    { icon: <Coffee />, value: '15+', label: 'Coffee Varieties' },
    { icon: <Award />, value: '25+', label: 'Awards Won' },
    { icon: <Users />, value: '10K+', label: 'Happy Customers' },
    { icon: <Leaf />, value: '100%', label: 'Sustainable' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-950 via-coffee-900 to-coffee-950 overflow-x-hidden" ref={containerRef}>
      
      {/* HERO SECTION WITH VIDEO BACKGROUND */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30"
            poster="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&h=1080&fit=crop"
          >
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            {/* Fallback image if video doesn't load */}
            <img 
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&h=1080&fit=crop" 
              alt="Coffee background"
              className="w-full h-full object-cover"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/90 via-coffee-900/80 to-coffee-950/95"></div>
          <div className="absolute inset-0 bg-pattern opacity-10"></div>
        </div>

        {/* Video Control Button */}
        <motion.button
          onClick={() => {
            if (videoRef.current) {
              if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
              } else {
                videoRef.current.pause();
                setIsPlaying(false);
              }
            }
          }}
          className="absolute bottom-32 left-8 z-20 w-12 h-12 rounded-full bg-gold-400/20 backdrop-blur-lg border border-gold-400/30 flex items-center justify-center text-gold-400 hover:bg-gold-400/30 transition-all duration-300"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </motion.button>

        <div className="container-custom mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400/10 border border-gold-400/20 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span className="text-gold-400 text-sm font-medium">✦ Premium Quality Since 2018</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight"
              >
                <span className="text-white">Sip into</span>
                <br />
                <span className="text-gradient">Infinite Flavor</span>
                <br />
                <span className="text-white/50 text-3xl md:text-4xl">Every Single Day</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-white/70 leading-relaxed max-w-lg backdrop-blur-sm bg-black/20 p-4 rounded-xl border border-white/5"
              >
                Where every cup tells a story. Experience the perfect blend of tradition 
                and innovation at DrinkLoop.co. Your journey to extraordinary coffee begins here.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/menu"
                  className="group relative px-8 py-4 bg-gold-400 hover:bg-gold-500 text-coffee-900 font-semibold rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg shadow-gold-400/20 hover:shadow-gold-400/40 overflow-hidden"
                >
                  <span className="relative z-10">Explore Menu</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gold-300 to-gold-500"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                </Link>
                <Link
                  to="/story"
                  className="px-8 py-4 border-2 border-white/20 hover:border-gold-400 text-white rounded-full transition-all duration-300 hover:bg-gold-400/10 flex items-center gap-2 group backdrop-blur-sm"
                >
                  <span>Our Story</span>
                  <Heart className="w-4 h-4 group-hover:text-gold-400 transition-colors" />
                </Link>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex gap-6 pt-4"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-gold-400" />
                  <span className="text-white/60 text-sm">100% Organic</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-gold-400" />
                  <span className="text-white/60 text-sm">Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-gold-400" />
                  <span className="text-white/60 text-sm">Loyalty Rewards</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - 3D Cup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
              className="relative"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-[500px] h-[500px] rounded-full bg-gold-400/10 blur-3xl"
                />
              </div>
              <div className="relative z-10">
                <Scene />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-8 h-14 border-2 border-white/20 rounded-full flex justify-center backdrop-blur-sm bg-black/20">
            <div className="w-2 h-3 bg-gold-400 rounded-full mt-3 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* FEATURES SECTION WITH IMAGES */}
      <section className="py-24 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/50 to-coffee-950/50"></div>
        
        <div className="container-custom mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block text-gold-400 text-4xl mb-4"
            >
              ∞
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">Why Choose</span>
              <span className="text-gradient block mt-2">DrinkLoop.co</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Discover what makes us the preferred choice for coffee lovers everywhere
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/90 via-coffee-950/50 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 from-gold-400/20 to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="w-12 h-12 rounded-full bg-gold-400/20 backdrop-blur-sm flex items-center justify-center text-gold-400 mb-3 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-gold-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-20 relative z-10">
        <div className="container-custom mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">Watch Our</span>
              <span className="text-gradient block mt-2">Coffee Story</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden aspect-video group"
          >
            <video
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=1920&h=1080&fit=crop"
              controls
              playsInline
            >
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            </video>
            
            {/* Overlay with play button */}
            <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/50 to-transparent flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gold-400/20 backdrop-blur-lg border border-gold-400/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Play className="w-10 h-10 text-gold-400 ml-1" />
                </div>
                <p className="text-white/60 text-sm">Click to watch our story</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENU PREVIEW WITH IMAGES */}
      <section className="py-24 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/50 to-coffee-900/50"></div>
        
        <div className="container-custom mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">Our</span>
              <span className="text-gradient block mt-2">Signature Menu</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Explore our carefully crafted selection of premium coffee and treats
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 ${
                  activeTab === category.id
                    ? 'bg-gold-400 text-coffee-900 font-bold shadow-lg shadow-gold-400/30'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                }`}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <AnimatePresence mode="wait">
            {menuCategories.map((category) => (
              activeTab === category.id && (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  {category.items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                      className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold-400/50 transition-all duration-300"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/80 to-transparent"></div>
                        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                          <h3 className="text-lg font-bold text-white">{item.name}</h3>
                          <span className="text-gold-400 font-bold text-lg">{item.price}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <button className="w-full py-2 bg-gold-400/20 hover:bg-gold-400/30 text-gold-400 rounded-xl text-sm font-medium transition-all duration-300 border border-gold-400/20 hover:border-gold-400/40">
                          Add to Order
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )
            ))}
          </AnimatePresence>

          <div className="text-center mt-8">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gold-400/20 text-gold-400 rounded-full hover:bg-gold-400/30 transition-all duration-300 border border-gold-400/20"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-20 relative z-10">
        <div className="container-custom mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">Our</span>
              <span className="text-gradient block mt-2">Gallery</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              A glimpse into the world of DrinkLoop.co
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className={`relative overflow-hidden rounded-2xl ${
                  index === 0 ? 'row-span-2' : ''
                }`}
              >
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  style={{ height: index === 0 ? '400px' : '190px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/50 to-coffee-900/50"></div>
        
        <div className="container-custom mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">What Our</span>
              <span className="text-gradient block mt-2">Customers Say</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl glass-effect border border-white/10 hover:border-gold-400/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold-400/30"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-white/40 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 relative z-10">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl glass-effect hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-gold-400 flex justify-center mb-3 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-white/50 text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative z-10">
        <div className="container-custom mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="relative p-12 md:p-16 rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 via-gold-400/10 to-transparent"></div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gold-400/10 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative z-10 text-center">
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
                className="text-6xl text-gold-400 mb-4 inline-block"
              >
                ∞
              </motion.div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Ready for Your Perfect Cup?
              </h3>
              <p className="text-white/70 max-w-2xl mx-auto mb-8">
                Join thousands of satisfied customers who start their day with DrinkLoop.co
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/menu"
                  className="group px-8 py-4 bg-gold-400 hover:bg-gold-500 text-coffee-900 font-bold rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg shadow-gold-400/30 hover:shadow-gold-400/50"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Order Now</span>
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 border-2 border-white/20 hover:border-gold-400 text-white rounded-full transition-all duration-300 hover:bg-gold-400/10 flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 py-12">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl text-gold-400">∞</span>
                <span className="text-2xl font-display font-bold text-white">DrinkLoop.co</span>
              </div>
              <p className="text-white/40 text-sm">Premium coffee since 2018</p>
              <div className="flex gap-3 mt-4">
                <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-white/30 hover:text-gold-400 transition-colors">
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-white/30 hover:text-gold-400 transition-colors">
                  <Facebook className="w-5 h-5" />
                </motion.a>
                <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-white/30 hover:text-gold-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-white/30 hover:text-gold-400 transition-colors">
                  <Youtube className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-white/40 text-sm">
                <li><Link to="/menu" className="hover:text-gold-400 transition-colors">Menu</Link></li>
                <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
                <li><Link to="/story" className="hover:text-gold-400 transition-colors">Our Story</Link></li>
                <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-3">Contact Info</h4>
              <ul className="space-y-2 text-white/40 text-sm">
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 123 Coffee Street</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (555) 123-4567</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@drinkloop.co</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-3">Opening Hours</h4>
              <ul className="space-y-2 text-white/40 text-sm">
                <li>Mon - Fri: 7:00 AM - 9:00 PM</li>
                <li>Saturday: 8:00 AM - 8:00 PM</li>
                <li>Sunday: 8:00 AM - 6:00 PM</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-6 text-center text-white/30 text-sm">
            <p>© 2024 DrinkLoop.co — Crafted with ☕ and ∞</p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: scrollProgress > 0.3 ? 1 : 0, scale: scrollProgress > 0.3 ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold-400 text-coffee-900 flex items-center justify-center shadow-2xl shadow-gold-400/30 hover:bg-gold-500 transition-all duration-300 hover:scale-110 group"
      >
        <ChevronDown className="w-6 h-6 transform rotate-180 group-hover:-translate-y-1 transition-transform" />
      </motion.button>
    </div>
  );
};

export default Home;