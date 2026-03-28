
import { BakeryItem, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'cakes',
    name: 'Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800',
    description: 'Delectable layers of joy for every celebration.'
  },
  {
    id: 'cookies',
    name: 'Cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800',
    description: 'Crispy on the edges, soft in the middle.'
  },
  {
    id: 'puff',
    name: 'Puff',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    description: 'Light, flaky, and golden-brown goodness.'
  },
  {
    id: 'donuts',
    name: 'Donuts',
    image: 'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?auto=format&fit=crop&q=80&w=800',
    description: 'Round treats dipped in pure happiness.'
  },
  {
    id: 'pastry',
    name: 'Pastry',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800',
    description: 'Artisan bites of sweet perfection.'
  }
];

export const BAKERY_ITEMS: BakeryItem[] = [
  // Cakes
  { id: 'c1', name: 'Chocolate Cake', category: 'cakes', price: '$24.99', description: 'Rich dark chocolate layers with ganache.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600' },
  { id: 'c2', name: 'Vanilla Cake', category: 'cakes', price: '$21.99', description: 'Light sponge with Madagascan vanilla bean.', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=600' },
  
  // Cookies
  { id: 'co1', name: 'Chocolate Cookies', category: 'cookies', price: '$3.50', description: 'Classic chunky double chocolate chip.', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600' },
  { id: 'co2', name: 'Nuts Cookies', category: 'cookies', price: '$3.75', description: 'Roasted almond and hazelnut crunch.', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600' },

  // Puff
  { id: 'p1', name: 'Regular Puff', category: 'puff', price: '$2.50', description: 'Buttery layers with savory filling.', image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=600' },
  { id: 'p2', name: 'Cheese Puff', category: 'puff', price: '$2.99', description: 'Loaded with melted cheddar and herbs.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' },

  // Donuts
  { id: 'd1', name: 'Chocolate Donut', category: 'donuts', price: '$1.99', description: 'Glazed chocolate ring with sprinkles.', image: 'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?auto=format&fit=crop&q=80&w=600' },
  { id: 'd2', name: 'Vanilla Donut', category: 'donuts', price: '$1.99', description: 'Classic vanilla glaze and soft dough.', image: 'https://images.unsplash.com/photo-1533910534207-90f2702902e7?auto=format&fit=crop&q=80&w=600' },

  // Pastry
  { id: 'ps1', name: 'Pista Pastry', category: 'pastry', price: '$4.50', description: 'Iranian pistachio cream and delicate sponge.', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600' },
  { id: 'ps2', name: 'Hazelnut Pastry', category: 'pastry', price: '$4.75', description: 'Toasted hazelnut praline with smooth mousse.', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=600' },
];
