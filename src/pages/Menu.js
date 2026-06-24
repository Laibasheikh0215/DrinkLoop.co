import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Plus, Minus, X, Star, Coffee, Milk, Droplet, Flame, 
  ThermometerSnowflake, ThermometerSun, Cookie, Cake, Donut, Croissant, ChevronDown } from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [basket, setBasket] = useState([]);
  const [showBasket, setShowBasket] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});

  const menuSections = [
    {
      id: 'hot-coffee',
      name: 'Hot Coffee',
      icon: <ThermometerSun className="w-5 h-5" />,
      description: 'Warm and comforting coffee brewed to perfection',
      items: [
        {
          id: 1,
          name: 'Cappuccino',
          category: 'hot-coffee',
          price: '$4.50',
          calories: 120,
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop',
          badge: 'Popular',
          rating: 4.8,
          description: 'Perfectly balanced with creamy foam and rich espresso.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Milk Foam' }
          ],
          customization: ['Size', 'Milk', 'Extra Shot'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 2,
          name: 'Latte',
          category: 'hot-coffee',
          price: '$4.75',
          calories: 150,
          image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=300&fit=crop',
          badge: 'Best Seller',
          rating: 4.9,
          description: 'Smooth and creamy with beautiful latte art.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Vanilla Syrup' }
          ],
          customization: ['Size', 'Milk', 'Flavor'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 3,
          name: 'Mocha',
          category: 'hot-coffee',
          price: '$5.00',
          calories: 280,
          image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop',
          badge: 'Chocolate Lover',
          rating: 4.7,
          description: 'Rich chocolate and espresso combined with steamed milk.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Flame className="w-4 h-4" />, name: 'Chocolate Syrup' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Whipped Cream' }
          ],
          customization: ['Size', 'Milk', 'Extra Chocolate'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 4,
          name: 'Americano',
          category: 'hot-coffee',
          price: '$3.75',
          calories: 15,
          image: 'https://images.unsplash.com/photo-1551030173-1227bcf6f1d3?w=400&h=300&fit=crop',
          badge: 'Classic',
          rating: 4.6,
          description: 'Bold and smooth espresso with hot water.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Hot Water' }
          ],
          customization: ['Size', 'Extra Shot'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 5,
          name: 'Flat White',
          category: 'hot-coffee',
          price: '$4.25',
          calories: 130,
          image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop',
          badge: 'Australian Style',
          rating: 4.8,
          description: 'Velvety smooth with microfoam and strong espresso.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Microfoam Milk' }
          ],
          customization: ['Size', 'Milk'],
          sizes: ['Small', 'Medium', 'Large']
        }
      ]
    },
    {
      id: 'cold-coffee',
      name: 'Cold Coffee',
      icon: <ThermometerSnowflake className="w-5 h-5" />,
      description: 'Refreshing iced coffee drinks for hot days',
      items: [
        {
          id: 6,
          name: 'Iced Latte',
          category: 'cold-coffee',
          price: '$4.50',
          calories: 90,
          image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop',
          badge: 'Popular',
          rating: 4.8,
          description: 'Our local coffee shop is a great place to start your day. Our lattes are made with fresh, hand-picked beans and are perfect for a quick pick-me-up.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Ice' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Vanilla Syrup' }
          ],
          customization: ['Size', 'Milk', 'Drink'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 7,
          name: 'Iced Caramel Mocha',
          category: 'cold-coffee',
          price: '$5.25',
          calories: 280,
          image: 'https://images.unsplash.com/photo-1578319439584-1e4b0efb2c39?w=400&h=300&fit=crop',
          badge: 'Best Seller',
          rating: 4.9,
          description: 'Our Iced Caramel Mocha is a delicious blend of iced coffee, steamed milk, and chocolate syrup. It\'s the perfect treat for a hot summer day.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Caramel Syrup' },
            { icon: <Flame className="w-4 h-4" />, name: 'Chocolate Syrup' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Ice' }
          ],
          customization: ['Size', 'Milk', 'Drink'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 8,
          name: 'Iced Caramel Macchiato',
          category: 'cold-coffee',
          price: '$5.50',
          calories: 250,
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop',
          badge: 'New',
          rating: 4.7,
          description: 'Our Iced Caramel Macchiato is a layered masterpiece of espresso, milk, and caramel. Perfect for those who love a sweet coffee experience.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Caramel Drizzle' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Vanilla Syrup' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Ice' }
          ],
          customization: ['Size', 'Milk', 'Drink'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 9,
          name: 'Iced Mocha',
          category: 'cold-coffee',
          price: '$4.75',
          calories: 280,
          image: 'https://images.unsplash.com/photo-1551030173-1227bcf6f1d3?w=400&h=300&fit=crop',
          badge: 'Classic',
          rating: 4.6,
          description: 'Our Iced Mocha is a rich and creamy coffee drink. It\'s the perfect way to start your day with a chocolate twist.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Fresh Espresso' },
            { icon: <Milk className="w-4 h-4" />, name: 'Steamed Milk' },
            { icon: <Flame className="w-4 h-4" />, name: 'Chocolate Syrup' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Ice' }
          ],
          customization: ['Size', 'Milk', 'Drink'],
          sizes: ['Small', 'Medium', 'Large']
        },
        {
          id: 10,
          name: 'Cold Brew',
          category: 'cold-coffee',
          price: '$4.00',
          calories: 5,
          image: 'https://images.unsplash.com/photo-1517701604599-bb29b880090f?w=400&h=300&fit=crop',
          badge: 'Smooth',
          rating: 4.8,
          description: 'Smooth and less acidic cold brew coffee steeped for 12 hours.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Cold Brew Coffee' },
            { icon: <Droplet className="w-4 h-4" />, name: 'Ice' }
          ],
          customization: ['Size', 'Milk', 'Sweetener'],
          sizes: ['Small', 'Medium', 'Large']
        }
      ]
    },
    {
      id: 'pastries',
      name: 'Pastries & Croissants',
      icon: <Croissant className="w-5 h-5" />,
      description: 'Freshly baked flaky pastries and croissants',
      items: [
        {
          id: 11,
          name: 'Butter Croissant',
          category: 'pastries',
          price: '$3.00',
          calories: 230,
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
          badge: 'Fresh',
          rating: 4.9,
          description: 'Flaky, buttery, and perfectly golden croissant baked fresh every morning.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Flour' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Yeast' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Salt' }
          ],
          customization: ['Warm', 'With Butter'],
          sizes: []
        },
        {
          id: 12,
          name: 'Pain au Chocolat',
          category: 'pastries',
          price: '$3.50',
          calories: 250,
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
          badge: 'Chocolate Lover',
          rating: 4.8,
          description: 'Flaky pastry filled with rich dark chocolate.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Pastry Dough' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Dark Chocolate' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 13,
          name: 'Danish Pastry',
          category: 'pastries',
          price: '$3.25',
          calories: 210,
          image: 'https://images.unsplash.com/photo-1610508427396-0bc8788629d2?w=400&h=300&fit=crop',
          badge: 'Seasonal',
          rating: 4.6,
          description: 'Fruit filled Danish pastry with cream cheese.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Pastry Dough' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cream Cheese' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Strawberry Jam' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Powdered Sugar' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 14,
          name: 'Almond Croissant',
          category: 'pastries',
          price: '$3.75',
          calories: 280,
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
          badge: 'Premium',
          rating: 4.7,
          description: 'Butter croissant filled with almond cream and topped with sliced almonds.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Croissant' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Almond Cream' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Sliced Almonds' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Powdered Sugar' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 15,
          name: 'Cinnamon Roll',
          category: 'pastries',
          price: '$3.50',
          calories: 300,
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
          badge: 'Sweet Treat',
          rating: 4.8,
          description: 'Soft and gooey cinnamon roll with cream cheese frosting.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Dough' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cinnamon' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Brown Sugar' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cream Cheese Frosting' }
          ],
          customization: ['Warm', 'Extra Frosting'],
          sizes: []
        }
      ]
    },
    {
      id: 'donuts',
      name: 'Donuts',
      icon: <Donut className="w-5 h-5" />,
      description: 'Fresh donuts made every morning',
      items: [
        {
          id: 16,
          name: 'Glazed Donut',
          category: 'donuts',
          price: '$2.00',
          calories: 190,
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
          badge: 'Best Seller',
          rating: 4.7,
          description: 'Classic glazed donut that melts in your mouth.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Flour' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Sugar' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Glaze' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Yeast' }
          ],
          customization: [],
          sizes: []
        },
        {
          id: 17,
          name: 'Chocolate Glazed',
          category: 'donuts',
          price: '$2.25',
          calories: 210,
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
          badge: 'Chocolate Lover',
          rating: 4.6,
          description: 'Rich chocolate glazed donut with sprinkles.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Donut' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Chocolate Glaze' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Sprinkles' }
          ],
          customization: [],
          sizes: []
        },
        {
          id: 18,
          name: 'Sprinkles Donut',
          category: 'donuts',
          price: '$2.25',
          calories: 200,
          image: 'https://images.unsplash.com/photo-1583185447976-2a906a6c30d5?w=400&h=300&fit=crop',
          badge: 'Kids Favorite',
          rating: 4.5,
          description: 'Colorful sprinkles on vanilla glazed donut.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Donut' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Vanilla Glaze' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Colorful Sprinkles' }
          ],
          customization: [],
          sizes: []
        },
        {
          id: 19,
          name: 'Jelly Donut',
          category: 'donuts',
          price: '$2.50',
          calories: 220,
          image: 'https://images.unsplash.com/photo-1583185447976-2a906a6c30d5?w=400&h=300&fit=crop',
          badge: 'Fruit Filled',
          rating: 4.6,
          description: 'Strawberry filled with powdered sugar dusting.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Donut' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Strawberry Jam' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Powdered Sugar' }
          ],
          customization: [],
          sizes: []
        }
      ]
    },
    {
      id: 'cookies',
      name: 'Cookies',
      icon: <Cookie className="w-5 h-5" />,
      description: 'Homemade cookies with secret family recipes',
      items: [
        {
          id: 20,
          name: 'Chocolate Chip Cookie',
          category: 'cookies',
          price: '$2.50',
          calories: 180,
          image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop',
          badge: 'Classic',
          rating: 4.8,
          description: 'Classic chocolate chip cookies with premium chocolate chunks.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Chocolate Chips' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Brown Sugar' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Vanilla' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 21,
          name: 'Oatmeal Raisin',
          category: 'cookies',
          price: '$2.50',
          calories: 170,
          image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop',
          badge: 'Healthy',
          rating: 4.5,
          description: 'Healthy and delicious oatmeal cookies with raisins.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Oats' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Raisins' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cinnamon' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 22,
          name: 'Double Chocolate Cookie',
          category: 'cookies',
          price: '$3.00',
          calories: 200,
          image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop',
          badge: 'For Chocolate Lovers',
          rating: 4.9,
          description: 'Double chocolate cookies with white chocolate chips.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Cocoa Powder' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Chocolate Chips' },
            { icon: <Coffee className="w-4 h-4" />, name: 'White Chocolate Chips' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' }
          ],
          customization: ['Warm'],
          sizes: []
        },
        {
          id: 23,
          name: 'Sugar Cookie',
          category: 'cookies',
          price: '$2.25',
          calories: 160,
          image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=400&h=300&fit=crop',
          badge: 'Sweet & Simple',
          rating: 4.4,
          description: 'Soft sugar cookies with colorful sprinkles.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Sugar' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Butter' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Sprinkles' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Vanilla' }
          ],
          customization: ['Warm'],
          sizes: []
        }
      ]
    },
    {
      id: 'puffs',
      name: 'Puffs & Savories',
      icon: <Croissant className="w-5 h-5" />,
      description: 'Savory pastries and puffs for every craving',
      items: [
        {
          id: 24,
          name: 'Chicken Puff',
          category: 'puffs',
          price: '$3.50',
          calories: 250,
          image: 'https://images.unsplash.com/photo-1625943553999-1d28309d36b9?w=400&h=300&fit=crop',
          badge: 'Savory',
          rating: 4.7,
          description: 'Flaky puff pastry filled with seasoned chicken and vegetables.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Puff Pastry' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Chicken' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Vegetables' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Spices' }
          ],
          customization: ['Spicy'],
          sizes: []
        },
        {
          id: 25,
          name: 'Vegetable Puff',
          category: 'puffs',
          price: '$3.00',
          calories: 200,
          image: 'https://images.unsplash.com/photo-1625943553999-1d28309d36b9?w=400&h=300&fit=crop',
          badge: 'Vegetarian',
          rating: 4.5,
          description: 'Flaky puff pastry filled with spiced mixed vegetables.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Puff Pastry' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Mixed Vegetables' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Spices' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cheese' }
          ],
          customization: ['Spicy'],
          sizes: []
        },
        {
          id: 26,
          name: 'Cheese Puff',
          category: 'puffs',
          price: '$3.25',
          calories: 220,
          image: 'https://images.unsplash.com/photo-1625943553999-1d28309d36b9?w=400&h=300&fit=crop',
          badge: 'Cheesy',
          rating: 4.8,
          description: 'Flaky puff pastry with melted cheese filling.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Puff Pastry' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Cheddar Cheese' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Herbs' }
          ],
          customization: ['Extra Cheese'],
          sizes: []
        },
        {
          id: 27,
          name: 'Spinach & Feta Puff',
          category: 'puffs',
          price: '$3.50',
          calories: 230,
          image: 'https://images.unsplash.com/photo-1625943553999-1d28309d36b9?w=400&h=300&fit=crop',
          badge: 'Mediterranean',
          rating: 4.6,
          description: 'Flaky puff pastry with spinach and feta cheese filling.',
          ingredients: [
            { icon: <Coffee className="w-4 h-4" />, name: 'Puff Pastry' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Spinach' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Feta Cheese' },
            { icon: <Coffee className="w-4 h-4" />, name: 'Garlic' }
          ],
          customization: ['Warm'],
          sizes: []
        }
      ]
    }
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'hot-coffee', label: 'Hot Coffee' },
    { id: 'cold-coffee', label: 'Cold Coffee' },
    { id: 'pastries', label: 'Pastries' },
    { id: 'donuts', label: 'Donuts' },
    { id: 'cookies', label: 'Cookies' },
    { id: 'puffs', label: 'Puffs & Savories' }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const filteredSections = menuSections.filter(section => {
    if (activeCategory === 'all') return true;
    return section.id === activeCategory;
  });

  const allItems = menuSections.flatMap(section => section.items);
  const searchFilteredItems = allItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  // If searching, show search results
  const displaySections = searchTerm ? 
    [{ id: 'search', name: 'Search Results', icon: <Search className="w-5 h-5" />, description: `Found ${searchFilteredItems.length} items`, items: searchFilteredItems }] :
    filteredSections;

  const addToBasket = (item) => {
    setBasket([...basket, item]);
  };

  const removeFromBasket = (index) => {
    const newBasket = [...basket];
    newBasket.splice(index, 1);
    setBasket(newBasket);
  };

  const getTotalPrice = () => {
    return basket.reduce((total, item) => total + parseFloat(item.price.replace('$', '')), 0).toFixed(2);
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-coffee-900 via-coffee-800 to-coffee-900">
      <div className="container-custom mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              Our <span className="text-gradient">Menu</span>
            </h1>
            <p className="text-white/60 mt-2">Discover our carefully crafted selection</p>
          </div>
          
          {/* Basket Button */}
          <button
            onClick={() => setShowBasket(!showBasket)}
            className="relative px-6 py-3 bg-gold-400/10 border border-gold-400/20 rounded-full hover:bg-gold-400/20 transition-all duration-300 flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5 text-gold-400" />
            <span className="text-white">My Basket</span>
            {basket.length > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold-400 text-coffee-900 rounded-full text-xs font-bold flex items-center justify-center">
                {basket.length}
              </span>
            )}
          </button>
        </div>

        {/* Search and Categories */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-12 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-white/40 focus:border-gold-400 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-gold-400 text-coffee-900'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Sections */}
        {displaySections.map((section) => {
          const itemsToShow = section.items;
          if (itemsToShow.length === 0) return null;

          return (
            <div key={section.id} className="mb-12">
              {/* Section Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-gold-400">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                    {section.name}
                  </h2>
                  <span className="text-white/40 text-sm font-medium bg-white/5 px-3 py-1 rounded-full">
                    {itemsToShow.length} items
                  </span>
                </div>
                <p className="text-white/50 text-sm ml-8">
                  {section.description}
                </p>
              </motion.div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {itemsToShow.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <div className="relative h-full">
                      {/* Card Front (Default View) */}
                      <motion.div
                        animate={{
                          opacity: hoveredItem === item.id ? 0 : 1,
                          scale: hoveredItem === item.id ? 0.95 : 1,
                          rotateY: hoveredItem === item.id ? -5 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl overflow-hidden border border-white/10 h-full"
                      >
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-transparent to-transparent"></div>
                          
                          {/* Badge */}
                          {item.badge && (
                            <div className="absolute top-3 left-3 px-3 py-1 bg-gold-400/90 text-coffee-900 text-xs font-bold rounded-full">
                              {item.badge}
                            </div>
                          )}
                          
                          {/* Rating */}
                          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                            <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                            <span className="text-white text-xs font-medium">{item.rating}</span>
                          </div>
                          
                          {/* Calories */}
                          <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs">
                            {item.calories} Cal
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-bold text-white">{item.name}</h3>
                            <span className="text-gold-400 font-bold">{item.price}</span>
                          </div>
                          <p className="text-white/60 text-sm line-clamp-2">
                            {item.description}
                          </p>
                          
                          {/* Customization Options */}
                          {item.customization && item.customization.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {item.customization.map((opt, idx) => (
                                <span key={idx} className="text-xs px-2 py-1 bg-white/5 rounded-full text-white/40 border border-white/5">
                                  {opt}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          {/* Add to Basket Button */}
                          <button
                            onClick={() => addToBasket(item)}
                            className="mt-4 w-full py-2 bg-gold-400/20 hover:bg-gold-400/30 text-gold-400 rounded-xl text-sm font-medium transition-all duration-300 border border-gold-400/20 hover:border-gold-400/40"
                          >
                            Add to Basket
                          </button>
                        </div>
                      </motion.div>

                      {/* Card Back (Hover View - Ingredients) */}
                      <motion.div
                        animate={{
                          opacity: hoveredItem === item.id ? 1 : 0,
                          scale: hoveredItem === item.id ? 1 : 0.95,
                          rotateY: hoveredItem === item.id ? 0 : 5,
                        }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-gradient-to-br from-gold-400/20 via-coffee-800/95 to-coffee-900/95 rounded-2xl border border-gold-400/30 p-6 flex flex-col"
                        style={{ pointerEvents: hoveredItem === item.id ? 'auto' : 'none' }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-bold text-white">{item.name}</h3>
                          <span className="text-gold-400 font-bold">{item.price}</span>
                        </div>
                        
                        <div className="flex-1">
                          <p className="text-white/60 text-xs mb-3">Ingredients:</p>
                          <div className="space-y-2">
                            {item.ingredients.map((ing, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-white/70 text-sm">
                                <span className="text-gold-400/60">{ing.icon}</span>
                                <span>{ing.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Customization on hover */}
                        {item.customization && item.customization.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <p className="text-white/40 text-xs mb-2">Customize:</p>
                            <div className="flex flex-wrap gap-2">
                              {item.customization.map((opt, idx) => (
                                <span key={idx} className="text-xs px-3 py-1 bg-white/10 rounded-full text-white/60 border border-white/10">
                                  {opt}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <button
                          onClick={() => addToBasket(item)}
                          className="mt-4 w-full py-2.5 bg-gold-400 text-coffee-900 rounded-xl text-sm font-bold transition-all duration-300 hover:bg-gold-500"
                        >
                          ADD TO BASKET
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Empty State */}
        {displaySections.every(section => section.items.length === 0) && (
          <div className="text-center py-20">
            <Coffee className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white/40">No items found</h3>
            <p className="text-white/20">Try adjusting your search or filter</p>
          </div>
        )}

        {/* Basket Sidebar */}
        <AnimatePresence>
          {showBasket && (
            <>
              <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                onClick={() => setShowBasket(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25 }}
                className="fixed right-0 top-0 h-full w-full md:w-96 bg-coffee-800 shadow-2xl z-50 p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">My Basket</h2>
                  <button
                    onClick={() => setShowBasket(false)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                {basket.length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag className="w-16 h-16 text-white/20 mx-auto mb-4" />
                    <p className="text-white/40">Your basket is empty</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {basket.map((item, index) => (
                        <div key={index} className="flex items-center gap-4 bg-white/5 rounded-xl p-3">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                            <p className="text-gold-400 text-sm">{item.price}</p>
                          </div>
                          <button
                            onClick={() => removeFromBasket(index)}
                            className="text-white/40 hover:text-red-400 transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-white/10 pt-4">
                      <div className="flex justify-between mb-4">
                        <span className="text-white/60">Total</span>
                        <span className="text-2xl font-bold text-gold-400">${getTotalPrice()}</span>
                      </div>
                      <button className="w-full py-3 bg-gold-400 text-coffee-900 font-bold rounded-xl hover:bg-gold-500 transition-colors">
                        Checkout
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Menu;