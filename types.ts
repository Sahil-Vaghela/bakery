
export interface BakeryItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export enum Page {
  Home = 'home',
  Items = 'items',
  About = 'about',
  Contact = 'contact'
}
