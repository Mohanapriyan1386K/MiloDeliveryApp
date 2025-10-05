export const imagesConstent = {
  MapImage: require('../../assets/Image/png/map.png'),
  MenuIcon: require('../../assets/Icon/Png/menu.png'),
  AddToCart: require('../../assets/Icon/Png/cart.png'),
  Back: require('../../assets/Icon/Png/left.png'),
  Search: require('../../assets/Icon/Png/search.png'),
  Clear: require('../../assets/Icon/Png/clear.png'),
  Clock: require('../../assets/Icon/Png/clock.png'),
  Delivery: require('../../assets/Icon/Png/ex.png'),
  Rating: require('../../assets/Icon/Png/star.png'),
  RightBack: require('../../assets/Icon/Png/back.png'),
  More: require('../../assets/Icon/Png/more.png'),
};

export const foodData = [
  { id: '1', name: 'All', image: require('../../assets/Image/png/fire.jpg') },
  {
    id: '2',
    name: 'Burger',
    image: require('../../assets/Image/png/burgeer.jpg'),
  },
  {
    id: '3',
    name: 'Pizza',
    image: require('../../assets/Image/png/PizzA.jpg'),
  },
  { id: '4', name: 'Sushi', image: require('../../assets/Image/png/suzi.jpg') },
  {
    id: '5',
    name: 'Pasta',
    image: require('../../assets/Image/png/burgeer.jpg'),
  },
  {
    id: '6',
    name: 'Ice Cream',
    image: require('../../assets/Image/png/Food1.jpg'),
  },
  {
    id: '7',
    name: 'Sandwich',
    image: require('../../assets/Image/png/Food2.jpg'),
  },
  {
    id: '8',
    name: 'Fries',
    image: require('../../assets/Image/png/Food3.jpg'),
  },
  {
    id: '9',
    name: 'Salad',
    image: require('../../assets/Image/png/Food4.jpg'),
  },
  {
    id: '10',
    name: 'Taco',
    image: require('../../assets/Image/png/Food6.jpg'),
  },
  {
    id: '11',
    name: 'Donut',
    image: require('../../assets/Image/png/Food7.jpg'),
  },
];

export const FlatListData = [
  {
    id: '1',
    name: 'Rose Garden Restaurant',
    image: require('../../assets/Image/png/PizzA.jpg'),
    rating: 4.7,
    delivery: 'Free',
    time: '20 min',
    tags: ['Burger', 'Chicken', 'Rice', 'Wings'],
  },
  {
    id: '2',
    name: 'Urban Spice Hub',
    image: require('../../assets/Image/png/Food1.jpg'),
    rating: 4.5,
    delivery: 'Free',
    time: '25 min',
    tags: ['Pizza', 'Pasta', 'Drinks'],
  },
  {
    id: '3',
    name: 'Healthy Green Bowl',
    image: require('../../assets/Image/png/Food2.jpg'),
    rating: 4.8,
    delivery: 'Free',
    time: '15 min',
    tags: ['Salad', 'Veggie', 'Smoothies'],
  },
  {
    id: '4',
    name: 'Spicy Delight',
    image: require('../../assets/Image/png/Food3.jpg'),
    rating: 4.6,
    delivery: 'Free',
    time: '30 min',
    tags: ['Indian', 'Curry', 'Rice'],
  },
  {
    id: '5',
    name: 'Ocean Fresh',
    rating: 4.9,
    image: require('../../assets/Image/png/Food4.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Seafood', 'Fish', 'Prawns'],
  },
  {
    id: '6',
    name: 'Street Food Corner',
    image: require('../../assets/Image/png/Food6.jpg'),
    rating: 4.4,
    delivery: 'Free',
    time: '22 min',
    tags: ['Noodles', 'Wraps', 'Fries'],
  },
  {
    id: '7',
    name: 'Golden Biryani House',
    image: require('../../assets/Image/png/Food7.jpg'),
    rating: 4.8,
    delivery: 'Free',
    time: '28 min',
    tags: ['Biryani', 'Chicken', 'Spicy'],
  },
  {
    id: '8',
    name: 'Italiano Pasta',
    image: require('../../assets/Image/png/Food8.jpg'),
    rating: 4.7,
    delivery: 'Free',
    time: '24 min',
    tags: ['Pasta', 'Pizza', 'Cheese'],
  },
  {
    id: '9',
    name: 'Sweet Tooth Desserts',
    image: require('../../assets/Image/png/Food9.jpg'),
    rating: 4.9,
    delivery: 'Free',
    time: '12 min',
    tags: ['Cakes', 'Ice Cream', 'Pastries'],
  },
  {
    id: '10',
    name: 'Asian Fusion Express',
    image: require('../../assets/Image/png/burgeer.jpg'),
    rating: 4.6,
    delivery: 'Free',
    time: '20 min',
    tags: ['Sushi', 'Ramen', 'Dimsum'],
  },
];

export const foodsList = [
  {
    id: 1,
    name: 'Burger Ferguson',
    restaurant: 'Spicy Restaurant',
    price: 40.0,
    currency: 'USD',
    image: require('../../assets/Image/png/PizzA.jpg'),
    ingredients: [
      'Sesame seed bun',
      'Lettuce',
      'Tomato',
      'Cheese',
      'Red onion',
      'Beef patty',
    ],
    available: true,
  },
  {
    id: 2,
    name: 'Cheesy Blaze',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food1.jpg'),
    price: 38.0,
    currency: 'USD',
    ingredients: [
      'Brioche bun',
      'Double cheddar',
      'Grilled onions',
      'Beef patty',
      'BBQ sauce',
    ],
    available: true,
  },
  {
    id: 3,
    name: 'Veggie Crunch',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food2.jpg'),
    price: 32.0,
    currency: 'USD',
    ingredients: [
      'Whole wheat bun',
      'Lettuce',
      'Tomato',
      'Cucumber',
      'Veg patty',
      'Mint mayo',
    ],
    available: true,
  },
  {
    id: 4,
    name: 'Spicy Inferno',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food3.jpg'),
    price: 42.0,
    currency: 'USD',
    ingredients: [
      'Sesame bun',
      'Jalapeños',
      'Pepper jack cheese',
      'Spicy sauce',
      'Beef patty',
    ],
    available: true,
  },
  {
    id: 5,
    name: 'Classic Delight',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food4.jpg'),
    price: 35.0,
    currency: 'USD',
    ingredients: [
      'Regular bun',
      'Lettuce',
      'Tomato',
      'Pickles',
      'American cheese',
      'Beef patty',
    ],
    available: true,
  },
  {
    id: 6,
    name: 'Mushroom Melt',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food6.jpg'),
    price: 39.0,
    currency: 'USD',
    ingredients: [
      'Brioche bun',
      'Sautéed mushrooms',
      'Swiss cheese',
      'Beef patty',
      'Garlic aioli',
    ],
    available: true,
  },
  {
    id: 7,
    name: 'Double Trouble',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food7.jpg'),
    price: 45.0,
    currency: 'USD',
    ingredients: [
      'Sesame bun',
      'Double beef patty',
      'Cheddar',
      'Onions',
      'Special sauce',
    ],
    available: true,
  },
  {
    id: 8,
    name: 'Paneer Tikka Burger',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food8.jpg'),
    price: 34.0,
    currency: 'USD',
    ingredients: [
      'Whole wheat bun',
      'Grilled paneer',
      'Onions',
      'Tikka sauce',
      'Lettuce',
    ],
    available: true,
  },
  {
    id: 9,
    name: 'Hawaiian Bliss',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/Food9.jpg'),
    price: 41.0,
    currency: 'USD',
    ingredients: [
      'Brioche bun',
      'Pineapple slice',
      'Ham',
      'Mozzarella',
      'Sweet chili sauce',
    ],
    available: true,
  },
  {
    id: 10,
    name: 'Black Bean Burger',
    restaurant: 'Spicy Restaurant',
    image: require('../../assets/Image/png/PizzA.jpg'),
    price: 33.0,
    currency: 'USD',
    ingredients: [
      'Multigrain bun',
      'Black bean patty',
      'Avocado',
      'Lettuce',
      'Chipotle mayo',
    ],
    available: true,
  },
];

export const restaurants = [
  {
    id: '1',
    foods: foodsList,
    name: 'Spice Garden',
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Indian',
    image: require('../../assets/Image/png/PizzA.jpg'),
    rating: 4.6,
    delivery: 'Free',
    time: '20 min',
    tags: ['Burger', 'Chicken', 'Rice', 'Wings'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
      { id: '5', name: 'Sandwich' },
      { id: '6', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Paneer Tikka', price: 220 },
        { id: 's2', name: 'Veg Samosa', price: 80 },
      ],
      main_course: [
        { id: 'm1', name: 'Butter Chicken', price: 350 },
        { id: 'm2', name: 'Paneer Butter Masala', price: 280 },
      ],
      drinks: [
        { id: 'd1', name: 'Mango Lassi', price: 120 },
        { id: 'd2', name: 'Masala Chai', price: 60 },
      ],
      desserts: [
        { id: 'ds1', name: 'Gulab Jamun', price: 90 },
        { id: 'ds2', name: 'Rasgulla', price: 85 },
      ],
    },
  },
  {
    id: '2',
    name: 'Pasta Palace',
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Italian',
    rating: 4.5,
    delivery: 'Free',
    image: require('../../assets/Image/png/burgeer.jpg'),
    time: '25 min',
    tags: ['Pizza', 'Pasta', 'Drinks'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],

    foods: foodsList,
    menu: {
      starters: [
        { id: 's1', name: 'Garlic Bread', price: 150 },
        { id: 's2', name: 'Bruschetta', price: 180 },
      ],
      main_course: [
        { id: 'm1', name: 'Spaghetti Carbonara', price: 400 },
        { id: 'm2', name: 'Penne Arrabbiata', price: 360 },
      ],
      drinks: [
        { id: 'd1', name: 'Red Wine', price: 450 },
        { id: 'd2', name: 'Lemon Soda', price: 120 },
      ],
      desserts: [
        { id: 'ds1', name: 'Tiramisu', price: 250 },
        { id: 'ds2', name: 'Panna Cotta', price: 230 },
      ],
    },
  },
  {
    id: '3',
    name: 'Dragon Wok',
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Chinese',
    rating: 4.4,
    image: require('../../assets/Image/png/Food1.jpg'),
    delivery: 'Free',
    time: '15 min',
    tags: ['Salad', 'Veggie', 'Smoothies'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Spring Rolls', price: 140 },
        { id: 's2', name: 'Chicken Dumplings', price: 180 },
      ],
      main_course: [
        { id: 'm1', name: 'Kung Pao Chicken', price: 320 },
        { id: 'm2', name: 'Veg Hakka Noodles', price: 260 },
      ],
      drinks: [
        { id: 'd1', name: 'Green Tea', price: 90 },
        { id: 'd2', name: 'Soy Milk', price: 110 },
      ],
      desserts: [
        { id: 'ds1', name: 'Sesame Balls', price: 150 },
        { id: 'ds2', name: 'Mango Pudding', price: 180 },
      ],
    },
  },
  {
    id: '4',
    name: 'Burger Hub',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'American',
    rating: 4.3,
    image: require('../../assets/Image/png/Food2.jpg'),
    delivery: 'Free',
    time: '30 min',
    tags: ['Indian', 'Curry', 'Rice'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'French Fries', price: 120 },
        { id: 's2', name: 'Cheese Sticks', price: 160 },
      ],
      main_course: [
        { id: 'm1', name: 'Classic Beef Burger', price: 300 },
        { id: 'm2', name: 'Veggie Burger', price: 240 },
      ],
      drinks: [
        { id: 'd1', name: 'Coca Cola', price: 70 },
        { id: 'd2', name: 'Milkshake', price: 150 },
      ],
      desserts: [
        { id: 'ds1', name: 'Chocolate Brownie', price: 190 },
        { id: 'ds2', name: 'Ice Cream Sundae', price: 200 },
      ],
    },
  },
  {
    id: '5',
    name: 'Taco Fiesta',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Mexican',
    rating: 4.5,
    image: require('../../assets/Image/png/Food3.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Seafood', 'Fish', 'Prawns'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Nachos with Salsa', price: 180 },
        { id: 's2', name: 'Quesadilla', price: 200 },
      ],
      main_course: [
        { id: 'm1', name: 'Chicken Tacos', price: 280 },
        { id: 'm2', name: 'Veg Burrito', price: 300 },
      ],
      drinks: [
        { id: 'd1', name: 'Margarita', price: 400 },
        { id: 'd2', name: 'Horchata', price: 150 },
      ],
      desserts: [
        { id: 'ds1', name: 'Churros', price: 180 },
        { id: 'ds2', name: 'Flan', price: 200 },
      ],
    },
  },
  {
    id: '6',
    name: 'Sushi World',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Japanese',
    rating: 4.7,
    image: require('../../assets/Image/png/Food4.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Sushi', 'Seafood', 'Fish'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Miso Soup', price: 120 },
        { id: 's2', name: 'Edamame', price: 150 },
      ],
      main_course: [
        { id: 'm1', name: 'Salmon Sushi Roll', price: 350 },
        { id: 'm2', name: 'Tempura Udon', price: 400 },
      ],
      drinks: [
        { id: 'd1', name: 'Sake', price: 450 },
        { id: 'd2', name: 'Matcha Latte', price: 200 },
      ],
      desserts: [
        { id: 'ds1', name: 'Mochi Ice Cream', price: 220 },
        { id: 'ds2', name: 'Dorayaki', price: 210 },
      ],
    },
  },
  {
    id: '7',
    name: 'BBQ Nation',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Barbecue',
    rating: 4.6,
    image: require('../../assets/Image/png/Food6.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['BBQ', 'Grilled', 'Meat'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'BBQ Chicken Wings', price: 240 },
        { id: 's2', name: 'Grilled Veg Skewers', price: 200 },
      ],
      main_course: [
        { id: 'm1', name: 'BBQ Ribs', price: 500 },
        { id: 'm2', name: 'Smoked Brisket', price: 550 },
      ],
      drinks: [
        { id: 'd1', name: 'Craft Beer', price: 300 },
        { id: 'd2', name: 'Iced Tea', price: 130 },
      ],
      desserts: [
        { id: 'ds1', name: 'Cheesecake', price: 240 },
        { id: 'ds2', name: 'Apple Pie', price: 220 },
      ],
    },
  },
  {
    id: '8',
    name: 'Mediterraneo',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Mediterranean',
    rating: 4.4,
    image: require('../../assets/Image/png/Food7.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Mediterranean', 'Seafood', 'Healthy'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
      { id: '5', name: 'Sandwich' },
      { id: '6', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Hummus with Pita', price: 180 },
        { id: 's2', name: 'Falafel', price: 200 },
      ],
      main_course: [
        { id: 'm1', name: 'Shawarma Wrap', price: 260 },
        { id: 'm2', name: 'Grilled Lamb Chops', price: 480 },
      ],
      drinks: [
        { id: 'd1', name: 'Mint Lemonade', price: 150 },
        { id: 'd2', name: 'Turkish Coffee', price: 120 },
      ],
      desserts: [
        { id: 'ds1', name: 'Baklava', price: 200 },
        { id: 'ds2', name: 'Kunafa', price: 250 },
      ],
    },
  },
  {
    id: '9',
    name: 'Cafe Delight',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Cafe',
    rating: 4.2,
    image: require('../../assets/Image/png/Food8.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Cafe', 'Snacks', 'Coffee'],

    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Veg Sandwich', price: 120 },
        { id: 's2', name: 'Cheese Toast', price: 140 },
      ],
      main_course: [
        { id: 'm1', name: 'Pasta Alfredo', price: 300 },
        { id: 'm2', name: 'Club Sandwich', price: 220 },
      ],
      drinks: [
        { id: 'd1', name: 'Cappuccino', price: 180 },
        { id: 'd2', name: 'Cold Coffee', price: 200 },
      ],
      desserts: [
        { id: 'ds1', name: 'Chocolate Muffin', price: 120 },
        { id: 'ds2', name: 'Croissant', price: 100 },
      ],
    },
  },
  {
    id: '10',
    name: 'Healthy Bites',
    foods: foodsList,
    Deatials:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet',
    cuisine: 'Healthy',
    rating: 4.8,
    image: require('../../assets/Image/png/Food9.jpg'),
    delivery: 'Free',
    time: '18 min',
    tags: ['Healthy', 'Vegan', 'Salad'],
    menus: [
      { id: '1', name: 'Burger' },
      { id: '2', name: 'Pizza' },
      { id: '3', name: 'Sandwich' },
      { id: '4', name: 'Pasta' },
    ],
    menu: {
      starters: [
        { id: 's1', name: 'Quinoa Salad', price: 250 },
        { id: 's2', name: 'Avocado Toast', price: 200 },
      ],
      main_course: [
        { id: 'm1', name: 'Grilled Chicken Bowl', price: 320 },
        { id: 'm2', name: 'Vegan Buddha Bowl', price: 300 },
      ],
      drinks: [
        { id: 'd1', name: 'Detox Juice', price: 180 },
        { id: 'd2', name: 'Kombucha', price: 220 },
      ],
      desserts: [
        { id: 'ds1', name: 'Chia Pudding', price: 180 },
        { id: 'ds2', name: 'Granola Bar', price: 150 },
      ],
    },
  },
];

interface FoodItem {
  id: number;
  name: string;
}

export const foodArray: FoodItem[] = [
  { id: 1, name: 'Cheese Burger' },
  { id: 2, name: 'Pepperoni Pizza' },
  { id: 3, name: 'Veggie Pasta' },
  { id: 4, name: 'Chicken Burger' },
  { id: 5, name: 'Margherita Pizza' },
  { id: 6, name: 'Grilled Sandwich' },
  { id: 7, name: 'Paneer Tikka' },
  { id: 8, name: 'Spicy Noodles' },
  { id: 9, name: 'Chocolate Cake' },
  { id: 10, name: 'Fruit Salad' },
];
