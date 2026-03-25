import { FoodItem } from '@/context/AppContext';

export const categories = [
  { id: '1', name: 'All', icon: '🍽️' },
  { id: '2', name: 'Pizza', icon: '🍕' },
  { id: '3', name: 'Burger', icon: '🍔' },
  { id: '4', name: 'Drinks', icon: '🥤' },
  { id: '5', name: 'Desserts', icon: '🍰' },
  { id: '6', name: 'Salads', icon: '🥗' },
];

export const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description:
      'Classic Italian pizza with fresh mozzarella, tomato sauce, and basil leaves on a thin crispy crust.',
    price: 12.99,
    image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg',
    category: 'Pizza',
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description:
      'Loaded with pepperoni slices, mozzarella cheese, and savory tomato sauce on a perfectly baked crust.',
    price: 14.99,
    image: 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg',
    category: 'Pizza',
    rating: 4.7,
  },
  {
    id: '3',
    name: 'Classic Burger',
    description:
      'Juicy beef patty with lettuce, tomato, onions, pickles, and special sauce on a toasted sesame bun.',
    price: 9.99,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg',
    category: 'Burger',
    rating: 4.6,
  },
  {
    id: '4',
    name: 'Cheese Burger',
    description:
      'Double beef patty with melted cheddar cheese, crispy bacon, and caramelized onions.',
    price: 11.99,
    image: 'https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg',
    category: 'Burger',
    rating: 4.8,
  },
  {
    id: '5',
    name: 'Fresh Orange Juice',
    description:
      'Freshly squeezed orange juice packed with vitamin C and natural sweetness.',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg',
    category: 'Drinks',
    rating: 4.3,
  },
  {
    id: '6',
    name: 'Iced Coffee',
    description:
      'Smooth cold brew coffee served over ice with a touch of cream and your choice of sweetener.',
    price: 5.49,
    image: 'https://images.pexels.com/photos/2594597/pexels-photo-2594597.jpeg',
    category: 'Drinks',
    rating: 4.4,
  },
  {
    id: '7',
    name: 'Chocolate Cake',
    description:
      'Rich, moist chocolate cake layered with chocolate ganache and topped with chocolate shavings.',
    price: 6.99,
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    category: 'Desserts',
    rating: 4.9,
  },
  {
    id: '8',
    name: 'Strawberry Cheesecake',
    description:
      'Creamy cheesecake on a graham cracker crust topped with fresh strawberries and glaze.',
    price: 7.99,
    image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg',
    category: 'Desserts',
    rating: 4.8,
  },
  {
    id: '9',
    name: 'Caesar Salad',
    description:
      'Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.',
    price: 8.99,
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg',
    category: 'Salads',
    rating: 4.2,
  },
  {
    id: '10',
    name: 'Greek Salad',
    description:
      'Fresh vegetables, feta cheese, olives, and oregano with olive oil dressing.',
    price: 9.49,
    image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg',
    category: 'Salads',
    rating: 4.4,
  },
  {
    id: '11',
    name: 'BBQ Chicken Pizza',
    description:
      'Grilled chicken, BBQ sauce, red onions, and cilantro on a cheesy base.',
    price: 15.99,
    image: 'https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg',
    category: 'Pizza',
    rating: 4.6,
  },
  {
    id: '12',
    name: 'Veggie Burger',
    description:
      'Plant-based patty with avocado, sprouts, tomato, and tahini sauce.',
    price: 10.99,
    image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg',
    category: 'Burger',
    rating: 4.5,
  },
];
