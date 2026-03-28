
import React from 'react';
import { Page } from '../types';
import { CATEGORIES, BAKERY_ITEMS } from '../constants';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featuredItems = [
    BAKERY_ITEMS.find(i => i.name === 'Chocolate Cake'),
    BAKERY_ITEMS.find(i => i.name === 'Chocolate Donut'),
    BAKERY_ITEMS.find(i => i.name === 'Pista Pastry'),
  ].filter(Boolean);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=2000"
            alt="Bakery background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block text-white/90 text-sm font-semibold tracking-[0.3em] uppercase mb-4 animate-fade-in">
            Welcome to Artisan Bakes
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-xl animate-slide-up">
            BCA Bakery Wala
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light mb-10 italic animate-slide-up animation-delay-200">
            "Freshly Baked Happiness"
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-400">
            <button 
              onClick={() => onNavigate(Page.Items)}
              className="bg-bakery-brown text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-bakery-chocolate transition-all hover:scale-105 shadow-lg"
            >
              Explore Menu
            </button>
            <button 
              onClick={() => onNavigate(Page.About)}
              className="bg-white/10 backdrop-blur-md text-white border border-white/40 px-10 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all shadow-lg"
            >
              Our Story
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Popular Items Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-bakery-chocolate mb-4">Chef's Recommendations</h2>
            <div className="w-24 h-1 bg-bakery-brown mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredItems.map((item) => (
              <div key={item!.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={item!.image} 
                    alt={item!.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-bakery-brown uppercase tracking-widest mb-2 block">{item!.category}</span>
                  <h3 className="text-2xl font-serif text-bakery-chocolate mb-3">{item!.name}</h3>
                  <p className="text-gray-500 mb-6 font-light">{item!.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold text-bakery-chocolate">{item!.price}</span>
                    <button 
                      onClick={() => onNavigate(Page.Items)}
                      className="text-bakery-brown font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      View Details <span className="text-lg">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-24 bg-bakery-cream/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif text-bakery-chocolate mb-4 text-left">Our Sweet Categories</h2>
              <p className="text-gray-600 font-light">From airy puffs to dense chocolate cakes, we have something to satisfy every craving.</p>
            </div>
            <button 
              onClick={() => onNavigate(Page.Items)}
              className="text-bakery-brown font-bold border-b-2 border-bakery-brown pb-1 hover:text-bakery-chocolate hover:border-bakery-chocolate transition-all"
            >
              View Full Menu
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => onNavigate(Page.Items)}
                className="group flex flex-col items-center"
              >
                <div className="w-full aspect-square rounded-full overflow-hidden mb-4 border-4 border-white shadow-md group-hover:shadow-xl transition-all duration-300">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <h3 className="text-lg font-serif font-bold text-bakery-chocolate group-hover:text-bakery-brown transition-colors">{cat.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Banner / CTA Section */}
      <section className="py-24 bg-bakery-brown relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>
        
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Ready to taste the freshness?</h2>
          <p className="text-xl text-white/80 font-light mb-12">
            Visit our store today or order online for the freshest bakes delivered to your doorstep.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button 
              onClick={() => onNavigate(Page.Items)}
              className="bg-white text-bakery-brown px-12 py-4 rounded-full text-lg font-bold hover:bg-bakery-cream transition-all shadow-xl"
            >
              Shop Now
            </button>
            <button 
              onClick={() => onNavigate(Page.Contact)}
              className="bg-transparent text-white border-2 border-white/40 px-12 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
