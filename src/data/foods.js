// Flat delivery fee applied to every non-empty order unless FREEDEL is active.
export const DELIVERY_FEE = 1.0;

// Category pills displayed in CategoryFilter (Favorites is added separately).
export const CATEGORIES = ['All', 'Rice', 'Noodle', 'Fast Food', 'Drink'];

// Allowed order lifecycle statuses used for filtering and Admin Demo updates.
export const ORDER_STATUSES = ['Pending', 'Preparing', 'Completed', 'Cancelled'];

// Lookup table of valid coupon codes and their discount rules.
export const COUPONS = {
  SAVE10: {
    code: 'SAVE10',
    type: 'percent',
    value: 10,
    label: '10% off subtotal',
  },
  FREEDEL: {
    code: 'FREEDEL',
    type: 'delivery',
    value: 0,
    label: 'Free delivery',
  },
  FOOD2: {
    code: 'FOOD2',
    type: 'fixed',
    value: 2.0,
    minSubtotal: 10.0,
    label: '$2.00 off orders $10+',
  },
};

// Sample menu catalog (F001-F005 are the core dishes, plus extra items per category).
export const initialFoods = [
  {
    id: 'F001',
    name: 'Fried Rice',
    category: 'Rice',
    price: 3.0,
    available: true,
    rating: 4.8,
    description:
      'Wok-tossed jasmine rice with egg, spring onions, sweet soy, and tender chicken slices.',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F002',
    name: 'Beef Noodle',
    category: 'Noodle',
    price: 4.0,
    available: true,
    rating: 4.9,
    description:
      'Rich slow-simmered beef broth with rice noodles, tender beef slices, fresh herbs, and lime.',
    image:
      'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F003',
    name: 'Chicken Burger',
    category: 'Fast Food',
    price: 3.5,
    available: true,
    rating: 4.6,
    description:
      'Crispy golden chicken fillet, melted cheddar, crisp lettuce, and house mayo in a toasted brioche bun.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F004',
    name: 'Orange Juice',
    category: 'Drink',
    price: 1.5,
    available: true,
    rating: 4.7,
    description:
      'Freshly squeezed chilled Valencia oranges with zero added sugar—bright and refreshing.',
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F005',
    name: 'Pizza',
    category: 'Fast Food',
    price: 7.0,
    available: false,
    rating: 4.5,
    description:
      'Wood-fired crust topped with San Marzano tomato sauce, fresh mozzarella, and sweet basil.',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F006',
    name: 'Lok Lak Rice',
    category: 'Rice',
    price: 4.5,
    available: true,
    rating: 4.9,
    description:
      'Savory stir-fried beef cubes served over steamed rice with fried egg and Kampot pepper-lime dip.',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F007',
    name: 'Pad Thai Noodle',
    category: 'Noodle',
    price: 3.75,
    available: true,
    rating: 4.7,
    description:
      'Tangy tamarind stir-fried rice noodles with shrimp, tofu, bean sprouts, and crushed roasted peanuts.',
    image:
      'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F008',
    name: 'Crispy French Fries',
    category: 'Fast Food',
    price: 2.0,
    available: true,
    rating: 4.4,
    description:
      'Double-fried sea-salted potato fries served piping hot with tangy tomato ketchup and garlic dip.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F009',
    name: 'Iced Milk Tea',
    category: 'Drink',
    price: 1.75,
    available: true,
    rating: 4.8,
    description:
      'Aromatic brewed black tea blended with creamy condensed milk over crushed ice.',
    image:
      'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F010',
    name: 'Grilled Chicken Rice',
    category: 'Rice',
    price: 3.5,
    available: true,
    rating: 4.6,
    description:
      'Lemongrass-marinated grilled chicken thigh with fragrant steamed rice, pickled veggies, and clear soup.',
    image:
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F011',
    name: 'Spicy Ramen',
    category: 'Noodle',
    price: 4.25,
    available: false,
    rating: 4.7,
    description:
      'Springy ramen noodles in fiery miso broth topped with soft-boiled egg, corn, and nori.',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'F012',
    name: 'Passion Fruit Soda',
    category: 'Drink',
    price: 1.8,
    available: true,
    rating: 4.5,
    description:
      'Sparkling soda infused with fresh passion fruit pulp, mint leaves, and a hint of honey.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=640&q=80',
  },
];
