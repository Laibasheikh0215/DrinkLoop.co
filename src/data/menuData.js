// Import images (we'll create these placeholder images or use online images)
// For now, we'll use Unsplash images as placeholders

export const menuData = {
  categories: [
    {
      id: 'coffee',
      name: 'Coffee',
      icon: '☕',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=400&fit=crop',
      description: 'Premium coffee sourced from the finest beans worldwide',
      items: [
        {
          id: 'espresso',
          name: 'Espresso',
          description: 'Rich and intense single shot',
          price: '$3.50',
          image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop',
          badge: 'Popular'
        },
        {
          id: 'cappuccino',
          name: 'Cappuccino',
          description: 'Perfectly balanced with creamy foam',
          price: '$4.50',
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop',
          badge: 'Best Seller'
        },
        {
          id: 'latte',
          name: 'Latte',
          description: 'Smooth and creamy with latte art',
          price: '$4.75',
          image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=300&fit=crop',
          badge: null
        },
        {
          id: 'mocha',
          name: 'Mocha',
          description: 'Chocolate delight with espresso',
          price: '$5.00',
          image: 'https://images.unsplash.com/photo-1578319439584-1e4b0efb2c39?w=400&h=300&fit=crop',
          badge: 'New'
        },
        {
          id: 'americano',
          name: 'Americano',
          description: 'Classic and bold with hot water',
          price: '$3.75',
          image: 'https://images.unsplash.com/photo-1551030173-1227bcf6f1d3?w=400&h=300&fit=crop',
          badge: null
        },
        {
          id: 'flat-white',
          name: 'Flat White',
          description: 'Velvety smooth with microfoam',
          price: '$4.25',
          image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop',
          badge: null
        }
      ]
    },
    {
      id: 'pastry',
      name: 'Pastry',
      icon: '🥐',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=400&fit=crop',
      description: 'Freshly baked pastries made with love daily',
      items: [
        {
          id: 'croissant',
          name: 'Croissant',
          description: 'Flaky, buttery, and perfectly golden',
          price: '$3.00',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
          badge: 'Fresh'
        },
        {
          id: 'pain-chocolat',
          name: 'Pain au Chocolat',
          description: 'Chocolate filled pastry delight',
          price: '$3.50',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
          badge: null
        },
        {
          id: 'danish',
          name: 'Danish Pastry',
          description: 'Fruit filled with cream cheese',
          price: '$3.25',
          image: 'https://images.unsplash.com/photo-1610508427396-0bc8788629d2?w=400&h=300&fit=crop',
          badge: 'Seasonal'
        },
        {
          id: 'muffin',
          name: 'Muffin',
          description: 'Blueberry or Chocolate chip',
          price: '$2.75',
          image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop',
          badge: null
        }
      ]
    },
    {
      id: 'cookies',
      name: 'Cookies',
      icon: '🍪',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&h=400&fit=crop',
      description: 'Homemade cookies with secret family recipes',
      items: [
        {
          id: 'chocolate-chip',
          name: 'Chocolate Chip',
          description: 'Classic favorite with premium chocolate',
          price: '$2.50',
          image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop',
          badge: 'Classic'
        },
        {
          id: 'oatmeal-raisin',
          name: 'Oatmeal Raisin',
          description: 'Healthy and delicious with oats',
          price: '$2.50',
          image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop',
          badge: null
        },
        {
          id: 'double-chocolate',
          name: 'Double Chocolate',
          description: 'For true chocolate lovers',
          price: '$3.00',
          image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop',
          badge: 'Popular'
        },
        {
          id: 'sugar-cookie',
          name: 'Sugar Cookie',
          description: 'Sweet and simple with sprinkles',
          price: '$2.25',
          image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=400&h=300&fit=crop',
          badge: null
        }
      ]
    },
    {
      id: 'donuts',
      name: 'Donuts',
      icon: '🍩',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=400&fit=crop',
      description: 'Fresh donuts made every morning',
      items: [
        {
          id: 'glazed',
          name: 'Glazed Donut',
          description: 'Classic glazed perfection',
          price: '$2.00',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
          badge: 'Best Seller'
        },
        {
          id: 'chocolate-glazed',
          name: 'Chocolate Glazed',
          description: 'Rich chocolate glaze',
          price: '$2.25',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
          badge: null
        },
        {
          id: 'sprinkles',
          name: 'Sprinkles Donut',
          description: 'Colorful sprinkles on vanilla glaze',
          price: '$2.25',
          image: 'https://images.unsplash.com/photo-1583185447976-2a906a6c30d5?w=400&h=300&fit=crop',
          badge: 'Kids Favorite'
        },
        {
          id: 'jelly',
          name: 'Jelly Donut',
          description: 'Strawberry filled with powdered sugar',
          price: '$2.50',
          image: 'https://images.unsplash.com/photo-1583185447976-2a906a6c30d5?w=400&h=300&fit=crop',
          badge: null
        }
      ]
    }
  ]
};