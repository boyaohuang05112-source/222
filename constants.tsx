
import { Dish, Season } from './types';

export const DISHES: Dish[] = [
  {
    id: '1',
    name: 'Pineapple Bun',
    description: 'Crispy golden crust with cold butter that melts just right.',
    image: '/吃的.png',
    ingredients: ['Lotus', 'Lime', 'Loral', 'Fermented'],
    story: 'Fragrant osmanthus blended with rice wine and lotus petals, balanced by fresh lime and sago pearls. Lightly sweet, naturally fermented.',
    stats: [
      { label: 'Sweetness', value: '45%' },
      { label: 'Butter Richness', value: '90%' },
      { label: 'Freshly Baked', value: 'Every 2 hours' }
    ]
  },
  {
    id: '2',
    name: 'Beef Don',
    description: 'Tender simmered beef served over warm, comforting rice.',
    image: '/niudon.png',
    ingredients: ['Prime Beef', 'Onions', 'Secret Dondon Sauce', 'Sushi Rice'],
    story: 'Our signature beef is slow-cooked for 12 hours to achieve maximum tenderness, inspired by family recipes from Hong Kong.',
    stats: [
      { label: 'Umami', value: 'High' },
      { label: 'Tenderize', value: '12h' },
      { label: 'Heat', value: 'Warm' }
    ]
  },
  {
    id: '3',
    name: 'Cantonese Sweet',
    description: 'A light, soothing sweet soup that warms you from within.',
    image: '/sweet.png',
    ingredients: ['Red Bean', 'Lotus Seed', 'Orange Peel'],
    story: 'Traditional dessert soup served warm. It uses premium 10-year aged sun-dried tangerine peel for a complex, nostalgic aroma.',
    stats: [
      { label: 'Sweetness', value: '30%' },
      { label: 'Temp', value: 'Hot' },
      { label: 'Aged Peel', value: '10Y' }
    ]
  },
  {
    id: '4',
    name: 'OYAKO DON',
    description: 'Tender chicken and fluffy eggs simmered in sweet dashi, served over warm rice.',
    image: '/饭.png',
    ingredients: ['Chicken Thigh', 'Eggs', 'Onion', 'Dashi', 'Soy Sauce', 'Mirin'],
    story: 'A comforting Japanese classic where "oyako" means parent and child — chicken and egg together in harmony. Our version uses free-range eggs and tender chicken, simmered in a delicate dashi broth until perfectly tender.',
    stats: [
      { label: 'Comfort', value: 'High' },
      { label: 'Egg Fluffiness', value: 'Perfect' },
      { label: 'Warmth', value: 'Hot' }
    ]
  },
  {
    id: '5',
    name: 'EGG CUSTARD',
    description: 'Silky smooth custard with a delicate, creamy texture and subtle sweetness.',
    image: '/eggg.png',
    ingredients: ['Eggs', 'Milk', 'Sugar', 'Vanilla', 'Caramel'],
    story: 'A classic dessert that brings comfort with every spoonful. Our egg custard is steamed to perfection, creating a velvety texture that melts in your mouth. Topped with a golden caramel sauce for the perfect balance of sweetness.',
    stats: [
      { label: 'Smoothness', value: 'Silky' },
      { label: 'Sweetness', value: 'Moderate' },
      { label: 'Texture', value: 'Velvety' }
    ]
  },
  {
    id: '6',
    name: 'BUBBLE TEA',
    description: 'Creamy brown sugar bubble tea with chewy tapioca pearls and rich, caramelized flavor.',
    image: '/bubble.png',
    ingredients: ['Black Sugar', 'Tapioca Pearls', 'Fresh Milk', 'Premium Tea', 'Ice'],
    story: 'A beloved Taiwanese classic that combines the richness of black sugar syrup with chewy tapioca pearls. Our bubble tea features handcrafted pearls that are perfectly soft and chewy, paired with premium tea and fresh milk. The brown sugar creates a deep, caramelized sweetness that balances beautifully with the creamy milk base.',
    stats: [
      { label: 'Sweetness', value: 'Adjustable' },
      { label: 'Pearl Texture', value: 'Chewy' },
      { label: 'Richness', value: 'Creamy' }
    ]
  }
];

export const SEASONS: Season[] = [
  {
    id: 'spring',
    name: 'SPRING',
    mapImage: '/chun.jpg',
    specialty: 'Matcha Cream Pineapple Bun'
  },
  {
    id: 'summer',
    name: 'SUMMER',
    mapImage: '/xia.jpg',
    specialty: 'Chilled Mango Sago'
  },
  {
    id: 'autumn',
    name: 'AUTUMN',
    mapImage: '/qiu.jpg',
    specialty: 'Chestnut Puree Bun'
  },
  {
    id: 'winter',
    name: 'WINTER',
    mapImage: '/dong.jpg',
    specialty: 'Hot Ginger Soup'
  }
];
